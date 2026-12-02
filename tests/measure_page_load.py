"""Measure cold mobile navigations against a local production build with Playwright."""

import argparse
import json
import os
from pathlib import Path
from statistics import median

from playwright.sync_api import expect, sync_playwright

PATHS = ("/", "/gamodzaxeba")
OBSERVE_PAINT = """
window.measuredLcp = 0;
window.measuredShifts = [];
new PerformanceObserver(list => {
    window.measuredLcp = list.getEntries().at(-1).startTime;
}).observe({type: 'largest-contentful-paint', buffered: true});
new PerformanceObserver(list => {
    window.measuredShifts.push(...list.getEntries()
        .filter(entry => !entry.hadRecentInput)
        .map(entry => [entry.startTime, entry.value]));
}).observe({type: 'layout-shift', buffered: true});
"""
NAVIGATION_METRICS = """
() => {
    const [navigation] = performance.getEntriesByType('navigation');
    const resources = performance.getEntriesByType('resource');
    const bytes = entries => entries.reduce((size, entry) => size + entry.encodedBodySize, 0);
    const js = resources.filter(entry => new URL(entry.name).pathname.endsWith('.js'));
    const fonts = resources.filter(entry => new URL(entry.name).pathname.endsWith('.woff2'));
    let cls = 0, score = 0, start = 0, previous = 0;
    for (const [time, value] of window.measuredShifts) {
        if (time - previous >= 1000 || time - start >= 5000) {
            score = 0;
            start = time;
        }
        score += value;
        cls = Math.max(cls, score);
        previous = time;
    }
    return {
        lcp_ms: Math.round(window.measuredLcp),
        load_ms: Math.round(navigation.loadEventEnd),
        startup_cls: Number(cls.toFixed(4)),
        response_body_bytes: bytes([navigation, ...resources]),
        javascript_body_bytes: bytes(js),
        font_body_bytes: bytes(fonts),
        completed_responses: resources.length + 1,
        script_paths: js.map(entry => new URL(entry.name).pathname),
    };
}
"""


def measure(browser, base_url, path):
    with browser.new_context(
        viewport={"width": 390, "height": 844}, device_scale_factor=2,
        is_mobile=True, has_touch=True,
    ) as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.add_init_script(OBSERVE_PAINT)
        session = context.new_cdp_session(page)
        session.send("Network.enable")
        session.send("Network.setCacheDisabled", {"cacheDisabled": True})
        session.send("Network.emulateNetworkConditions", {
            "offline": False, "latency": 150,
            "downloadThroughput": 1_600_000 / 8, "uploadThroughput": 750_000 / 8,
        })
        session.send("Emulation.setCPUThrottlingRate", {"rate": 4})
        session.send("Performance.enable")
        response = page.goto(base_url + path, wait_until="load")
        assert response is not None and response.ok, path
        # Use the same observation window after load to include late hydration and prefetch.
        page.wait_for_timeout(1500)
        result = page.evaluate(NAVIGATION_METRICS)
        assert result["lcp_ms"] > 0, path
        metrics = {metric["name"]: metric["value"] for metric in session.send("Performance.getMetrics")["metrics"]}
        result["script_ms"] = round(metrics["ScriptDuration"] * 1000)
        result["task_ms"] = round(metrics["TaskDuration"] * 1000)

        # Validate an interaction after sampling the cold load.
        if path == "/":
            toggle = page.get_by_role("button", name="Toggle menu")
            toggle.tap()
            expect(toggle).to_have_attribute("aria-expanded", "true")
        else:
            question = page.locator("details").nth(1)
            question.locator("summary").tap()
            expect(question).to_have_attribute("open", "")
        assert not errors, errors
        return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="http://127.0.0.1:3000")
    parser.add_argument("--runs", type=int, default=8)
    parser.add_argument("--label", required=True)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    if args.runs < 1:
        parser.error("--runs must be positive")

    results = {path: [] for path in PATHS}
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE"))
        # Warm server-side image optimization without warming any measured browser cache.
        for path in PATHS:
            measure(browser, args.base_url, path)
        for iteration in range(args.runs):
            for path in PATHS if iteration % 2 == 0 else reversed(PATHS):
                results[path].append(measure(browser, args.base_url, path))
            print(f"{args.label}: {iteration + 1}/{args.runs}", flush=True)
        version = browser.version

    args.output.write_text(json.dumps({
        "label": args.label, "chromium": version, "runs": results,
    }, indent=2) + "\n")
    for path, runs in results.items():
        summary = {}
        for metric in runs[0]:
            if metric == "script_paths":
                continue
            values = [run[metric] for run in runs]
            summary[metric] = [median(values), min(values), max(values)]
        print(f"{path} median/min/max: {json.dumps(summary)}")


if __name__ == "__main__":
    main()
