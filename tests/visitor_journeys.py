"""Run with Python Playwright against npm run dev on port 3000.

Set CHROMIUM_EXECUTABLE to use a system Chromium, or install Playwright Chromium.
To check analytics, start the app with NEXT_PUBLIC_GA_ID=G-TEST000001 and
run the test with CHECK_ANALYTICS=1. Analytics and messaging are intercepted.
"""

import json
import os
import re
from urllib.parse import parse_qs, urlsplit
from xml.etree import ElementTree

from playwright.sync_api import expect, sync_playwright


BASE_URL = os.getenv("BASE_URL", "http://127.0.0.1:3000")
CANONICAL_HOME = "https://www.homerehab.ge"
CHECK_ANALYTICS = os.getenv("CHECK_ANALYTICS") == "1"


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
    expect(page.locator("#home img")).to_have_attribute("alt", re.compile("A physical therapist"))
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


def check_contact_contrast(controls):
    for control in controls.all():
        colors = control.evaluate(
            r"""element => {
                const {color, backgroundColor} = getComputedStyle(element);
                return [color, backgroundColor].map(value => value.match(/\d+/g).map(Number));
            }"""
        )
        if len(colors[1]) == 4 and colors[1][3] == 0:
            continue

        def luminance(rgb):
            channels = [value / 255 for value in rgb[:3]]
            linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in channels]
            return sum(c * weight for c, weight in zip(linear, (0.2126, 0.7152, 0.0722)))

        light, dark = sorted(map(luminance, colors), reverse=True)
        assert (light + 0.05) / (dark + 0.05) >= 4.5, control.inner_text()


def check_visit_page(page):
    page.locator('a[href="/gamodzaxeba"]').click()
    expect(page).to_have_url(f"{BASE_URL}/gamodzaxeba")
    expect(page.locator("html")).to_have_attribute("lang", "ka")
    expect(page.locator("main")).to_have_attribute("lang", "ka")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    expect(page.locator('nav [aria-current="page"]')).to_be_visible()
    for target in ("services", "conditions", "coverage"):
        expect(page.locator(f'a[href="/#{target}"]')).to_be_visible()

    call_links = page.locator('a[href="tel:+995591314222"]')
    expect(call_links).to_have_count(2)
    whatsapp = page.get_by_role("link", name="WhatsApp", exact=True)
    expect(whatsapp).to_have_attribute("href", re.compile(r"^https://wa\.me/995591314222\?text="))
    check_contact_contrast(page.locator('a[href^="tel:"], a[href^="https://wa.me/"]'))
    if CHECK_ANALYTICS:
        page.wait_for_function(
            "() => window.dataLayer?.some(entry => entry[0] === 'config' && entry[1] === 'G-TEST000001')"
        )
        for call_link in call_links.all():
            call_link.click()

    with page.expect_popup() as popup:
        whatsapp.click()
    expect(popup.value.get_by_text("Simulated WhatsApp handoff")).to_be_visible()
    popup.value.close()
    if CHECK_ANALYTICS:
        events = page.evaluate(
            """window.dataLayer.filter(entry => entry[0] === 'event' &&
                entry[2]?.location?.startsWith('visit_')).map(entry => [entry[1], entry[2]])"""
        )
        assert events == [
            ["call_click", {"location": "visit_header"}],
            ["call_click", {"location": "visit_cta"}],
            ["message_click", {"channel": "whatsapp", "location": "visit_cta"}],
        ], events

    page.locator('article nav a[href="/"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")
    expect(page.locator("html")).to_have_attribute("lang", "en")


def check_recovery(page):
    visit(page, "/qa-page-does-not-exist", 404)
    expect(page.locator("html")).to_have_attribute("lang", "ka")
    expect(page.locator("main")).to_have_attribute("lang", "ka")
    page.locator('main a[href="/"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")


def check_initial_search_markup(browser):
    with browser.new_context(java_script_enabled=False) as context:
        page = context.new_page()
        for path, canonical in (("/", CANONICAL_HOME), ("/gamodzaxeba", f"{CANONICAL_HOME}/gamodzaxeba")):
            visit(page, path)
            expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", canonical)
            nodes = json.loads(page.locator('script[type="application/ld+json"]').text_content())["@graph"]
            if path == "/":
                business = next(node for node in nodes if node["@type"] == "MedicalBusiness")
                assert not {"availableService", "medicalSpecialty"} & business.keys()
                assert all(area["@type"] in {"City", "Place"} for area in business["areaServed"])
                expect(page.locator("#specialist ul li")).to_have_count(2)
                expect(page.locator('a[href="/gamodzaxeba"]')).to_be_visible()
            else:
                breadcrumb = next(node for node in nodes if node["@type"] == "BreadcrumbList")
                names = [item["name"] for item in breadcrumb["itemListElement"]]
                expect(page.locator("article nav li a")).to_have_text(names[0])
                expect(page.locator('article nav [aria-current="page"]')).to_contain_text(names[1])
                expect(page.get_by_text("ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა", exact=False)).to_contain_text("დარეკეთ 112-ზე")
                expect(page.get_by_role("link", name="WhatsApp")).to_be_visible()

        sitemap = context.request.get(f"{BASE_URL}/sitemap.xml")
        assert sitemap.ok
        entries = ElementTree.fromstring(sitemap.text())
        assert [child.text for entry in entries for child in entry] == [
            CANONICAL_HOME,
            f"{CANONICAL_HOME}/gamodzaxeba",
        ]


def main():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_EXECUTABLE"),
            args=["--no-sandbox"],
        )
        check_initial_search_markup(browser)
        for width, height in ((1440, 900), (390, 844), (320, 568)):
            with browser.new_context(
                viewport={"width": width, "height": height},
                reduced_motion="no-preference" if width == 390 else "reduce",
            ) as context:
                # A blocked popup exercises fallback without contacting the real recipient.
                context.add_init_script(
                    """window.handoffs=[]; window.open=(url)=>{window.handoffs.push(url);return null};
                    document.addEventListener('click', event => {
                        if (event.target.closest('a[href^="tel:"]')) event.preventDefault();
                    }, true);"""
                )
                context.route(
                    "https://www.googletagmanager.com/**",
                    lambda route: route.fulfill(content_type="application/javascript", body=""),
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
                check_contact_contrast(page.locator(
                    'a[href^="tel:"], a[href^="https://wa.me/"], a[href^="viber:"], #callback button[type="submit"]'
                ))
                check_callback(page)
                check_visit_page(page)
                check_recovery(page)
                assert not errors, errors
                print(f"Visitor journeys passed at {width}×{height}")


if __name__ == "__main__":
    main()
