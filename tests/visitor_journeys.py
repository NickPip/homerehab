"""Run with Python Playwright against npm run dev on port 3000.

Set CHROMIUM_EXECUTABLE to use a system Chromium, or install Playwright Chromium.
"""

import os
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


BASE_URL = os.getenv("BASE_URL", "http://127.0.0.1:3000")


def visit(page, path, status=200):
    response = page.goto(f"{BASE_URL}{path}", timeout=90_000)
    assert response is not None and response.status == status


def check_navigation(page, width):
    if width >= 1024:
        toggle = page.get_by_role("button", name="Change language")
        toggle.focus()
        page.keyboard.press("Enter")
        expect(toggle).to_have_attribute("aria-expanded", "true")
        page.keyboard.press("Tab")
        expect(page.get_by_role("button", name="ქართული", exact=True)).to_be_focused()
        page.keyboard.press("Escape")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()
        page.keyboard.press("Enter")
        page.get_by_role("button", name="English", exact=True).click()
        expect(toggle).to_be_focused()
    else:
        toggle = page.get_by_role("button", name="Toggle menu")
        toggle.focus()
        page.keyboard.press("Enter")
        expect(toggle).to_have_attribute("aria-expanded", "true")
        page.keyboard.press("Tab")
        page.keyboard.press("Escape")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()
        page.keyboard.press("Enter")
        page.get_by_role("button", name="Toggle language").click()
        page.locator('header nav:visible a[href="#faq"]').click()
        expect(page).to_have_url(f"{BASE_URL}/#faq")
        expect(toggle).to_have_attribute("aria-expanded", "false")

    expect(page.locator("html")).to_have_attribute("lang", "en")
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", "en")


def check_home_content(page):
    for target in ("services", "specialist", "coverage", "faq", "contact"):
        expect(page.locator(f"#{target}")).to_be_visible()
    faq = page.locator("#faq details").nth(1)
    expect(faq).not_to_have_attribute("open", "")
    faq.locator("summary").focus()
    page.keyboard.press("Enter")
    expect(faq).to_have_attribute("open", "")
    page.keyboard.press("Space")
    expect(faq).not_to_have_attribute("open", "")

    photo = page.locator("#specialist img")
    first_specialist = photo.get_attribute("alt")
    page.get_by_role("button", name="Next", exact=True).click()
    expect(photo).not_to_have_attribute("alt", first_specialist)
    page.get_by_role("button", name="Previous", exact=True).click()
    expect(photo).to_have_attribute("alt", first_specialist)


def check_callback(page):
    form = page.locator("#callback form")
    submit = form.get_by_role("button")
    name = form.get_by_role("textbox", name="Your name")
    phone = form.get_by_role("textbox", name="Phone number")
    submit.click()
    expect(name).to_be_focused()
    name.fill("   ")
    submit.click()
    expect(name).to_be_focused()
    name.fill("QA Visitor")
    for invalid in ("abc", "-------", "123"):
        phone.fill(invalid)
        submit.click()
        expect(phone).to_be_focused()
        assert page.evaluate("window.handoffs.length") == 0

    phone.fill("+1 (202) 555-0100")
    district = form.get_by_role("combobox")
    district.select_option(index=1)
    selected = district.input_value()
    form.locator("textarea").fill("Synthetic QA & recovery")
    submit.click()
    handoffs = page.evaluate("window.handoffs")
    assert len(handoffs) == 1
    url = urlsplit(handoffs[0])
    assert url.scheme == "https" and url.netloc == "wa.me"
    draft = parse_qs(url.query)["text"][0]
    for detail in ("QA Visitor", "+1 (202) 555-0100", selected, "Synthetic QA & recovery"):
        assert detail in draft

    fallback = form.get_by_role("link", name="WhatsApp did not open? Tap here.")
    expect(fallback).to_have_attribute("href", handoffs[0])
    phone.fill("202 555 0101")
    expect(fallback).to_have_count(0)
    submit.click()
    expect(fallback).to_be_visible()
    assert "202 555 0101" in parse_qs(urlsplit(fallback.get_attribute("href")).query)["text"][0]
    assert "0100" not in fallback.get_attribute("href")
    expect(form.locator('a[href^="tel:"]')).to_have_accessible_name("+995 591 31 42 22")
    with page.expect_popup() as popup:
        fallback.click()
    expect(popup.value.get_by_text("Simulated WhatsApp handoff")).to_be_visible()
    popup.value.close()
    expect(phone).to_have_value("202 555 0101")


def check_recovery(page):
    page.locator('a[href="/gamodzaxeba"]').click()
    expect(page).to_have_url(f"{BASE_URL}/gamodzaxeba")
    expect(page.locator("main")).to_have_attribute("lang", "ka")
    page.locator('article nav a[href="/"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")
    expect(page.locator("html")).to_have_attribute("lang", "en")

    visit(page, "/qa-page-does-not-exist", 404)
    expect(page.locator("main")).to_have_attribute("lang", "ka")
    page.locator('main a[href="/"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")


def main():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_EXECUTABLE"),
            args=["--no-sandbox"],
        )
        for width, height in ((1440, 900), (390, 844), (320, 568)):
            with browser.new_context(
                viewport={"width": width, "height": height},
                reduced_motion="no-preference" if width == 390 else "reduce",
            ) as context:
                # A blocked popup exercises fallback without contacting the real recipient.
                context.add_init_script(
                    "window.handoffs=[]; window.open=(url)=>{window.handoffs.push(url);return null}"
                )
                context.route(
                    "https://wa.me/**",
                    lambda route: route.fulfill(
                        content_type="text/html", body="<p>Simulated WhatsApp handoff</p>"
                    ),
                )
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.on(
                    "response",
                    lambda response: errors.append(f"{response.status} {response.url}")
                    if response.status >= 400 and "/qa-page-does-not-exist" not in response.url
                    else None,
                )
                visit(page, "/")
                expect(page.locator("html")).to_have_attribute("lang", "ka")
                assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
                check_navigation(page, width)
                check_home_content(page)
                check_callback(page)
                check_recovery(page)
                assert not errors, errors
                print(f"Visitor journeys passed at {width}×{height}")


if __name__ == "__main__":
    main()
