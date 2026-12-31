"""Run with Python Playwright against a production build on port 3000 (CI does this on every PR).

The app needs a migrated database (DATABASE_URL, PAYLOAD_SECRET) and ALLOW_INDEXING=true at
both build and start, because the tests check the production search markup:

    npx payload migrate && ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm start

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
REHABILITATION_SLUGS = (
    "insultis-shemdeg",
    "endoprotezirebis-shemdeg",
    "bardzaqis-qelis-motekhiloba",
    "zurgis-tkivili",
    "parkinsonis-daavadeba",
    "brtqelterpianoba",
    "bavshvis-tanadoba",
    "skoliozi",
    "artrozi",
    "bavshvis-fizioterapia",
    "gapantuli-sklerozi",
    "motekhilobis-shemdeg",
    "jvaredini-iogi",
    "mkhris-tkivili",
    "kisris-tkivili",
    "mjdomare-samushao",
    "suntkviti-reabilitatsia",
    "khandazmulebi",
    "tsoliti-patsienti",
)
# The callback API is intercepted so the journeys never write to the database or notify the owner.
CALLBACK_API = {"fail": False, "requests": []}


def fulfill_callback(route):
    if CALLBACK_API["fail"]:
        route.fulfill(status=503, json={"ok": False})
        return
    CALLBACK_API["requests"].append(route.request.post_data_json)
    route.fulfill(json={"ok": True})


def visit(page, path, status=200):
    response = page.goto(f"{BASE_URL}{path}", timeout=90_000)
    assert response is not None and response.status == status


def check_navigation(page, width):
    page.evaluate("localStorage.setItem('language', 'en')")
    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", "ka")

    if width < 1024:
        toggle = page.get_by_role("button", name="Toggle menu")
        toggle.focus()
        page.keyboard.press("Enter")
        expect(toggle).to_have_attribute("aria-expanded", "true")
        page.keyboard.press("Tab")
        page.keyboard.press("Escape")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()
        page.keyboard.press("Enter")
        page.locator('header nav:visible a[href="#faq"]').click()
        expect(page).to_have_url(f"{BASE_URL}/#faq")
        expect(toggle).to_have_attribute("aria-expanded", "false")

    english = page.get_by_role("link", name="English", exact=True)
    english.focus()
    expect(english).to_be_focused()
    page.keyboard.press("Enter")
    expect(page).to_have_url(f"{BASE_URL}/en")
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
    sent = len(CALLBACK_API["requests"])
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
    assert len(CALLBACK_API["requests"]) == sent

    # Saving fails: the request is offered through WhatsApp instead, already written.
    CALLBACK_API["fail"] = True
    phone.fill("+1 (202) 555-0100")
    district = form.get_by_role("combobox")
    district.select_option(index=1)
    selected = district.input_value()
    form.locator("textarea").fill("Synthetic QA & recovery")
    submit.click()
    fallback = form.get_by_role("link", name="Open WhatsApp with my request")
    expect(fallback).to_be_visible()
    url = urlsplit(fallback.get_attribute("href"))
    assert url.scheme == "https" and url.netloc == "wa.me"
    draft = parse_qs(url.query)["text"][0]
    for detail in ("QA Visitor", "+1 (202) 555-0100", selected, "Synthetic QA & recovery"):
        assert detail in draft
    assert page.evaluate("window.handoffs.length") == 0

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

    # Saving works: the request reaches the server and the visitor sees a confirmation.
    CALLBACK_API["fail"] = False
    submit.click()
    expect(form.get_by_role("status")).to_contain_text("your request has been received")
    expect(fallback).to_have_count(0)
    body = CALLBACK_API["requests"][-1]
    assert body["name"] == "QA Visitor" and body["phone"] == "202 555 0101"
    assert body["district"] == selected and body["message"] == "Synthetic QA & recovery"
    assert body["website"] == ""
    assert page.evaluate("window.handoffs.length") == 0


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
    page.locator('a[href="/en/gamodzaxeba"]').click()
    expect(page).to_have_url(f"{BASE_URL}/en/gamodzaxeba")
    expect(page.locator("html")).to_have_attribute("lang", "en")
    expect(page.locator("main")).to_have_attribute("lang", "en")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    expect(page.locator('nav [aria-current="page"]')).to_be_visible()
    for target in ("services", "conditions", "coverage"):
        expect(page.locator(f'a[href="/en#{target}"]')).to_be_visible()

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

    page.locator('header a[hreflang="ru"]').click()
    expect(page).to_have_url(f"{BASE_URL}/ru/gamodzaxeba")
    expect(page.locator("html")).to_have_attribute("lang", "ru")
    page.locator('header a[hreflang="en"]').click()
    expect(page).to_have_url(f"{BASE_URL}/en/gamodzaxeba")
    page.locator('article nav a[href="/en"]').click()
    expect(page).to_have_url(f"{BASE_URL}/en")
    expect(page.locator("html")).to_have_attribute("lang", "en")


def check_recovery(page):
    visit(page, "/qa-page-does-not-exist", 404)
    expect(page.locator("html")).to_have_attribute("lang", "ka")
    expect(page.locator("main")).to_have_attribute("lang", "ka")
    page.locator('main a[href="/"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")


def check_russian_journey(page):
    page.locator('header a[hreflang="ru"]').click()
    expect(page).to_have_url(f"{BASE_URL}/ru")
    expect(page.locator("html")).to_have_attribute("lang", "ru")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")

    if CHECK_ANALYTICS:
        page.wait_for_function(
            "() => window.dataLayer?.some(entry => entry[0] === 'config' && entry[1] === 'G-TEST000001')"
        )
        page.locator('header a[href="tel:+995591314222"]').click()

    expect(page.locator('#coverage a[aria-label="Viber"]')).to_have_attribute(
        "href", "viber://chat?number=%2B995591314222"
    )
    form = page.locator("#callback form")
    name = form.get_by_role("textbox", name="Ваше имя")
    phone = form.get_by_role("textbox", name="Номер телефона")
    submit = form.get_by_role("button", name="Заказать звонок")
    submit.click()
    assert name.evaluate("field => field.validationMessage") == "Введите ваше имя."
    name.fill("Анна")
    submit.click()
    assert phone.evaluate("field => field.validationMessage") == "Введите номер телефона."
    phone.fill("123")
    submit.click()
    assert phone.evaluate("field => field.validationMessage") == "Введите номер телефона из 7–15 цифр."
    phone.fill("+1 202 555 0100")
    form.get_by_role("combobox", name="Район").select_option(label="Ваке")
    submit.click()
    expect(form.get_by_role("status")).to_contain_text("Спасибо, ваша заявка получена.")
    body = CALLBACK_API["requests"][-1]
    assert body["district"] == "Ваке" and body["locale"] == "ru" and body["page"] == "/ru"

    page.locator('a[href="/ru/gamodzaxeba"]').click()
    expect(page).to_have_url(f"{BASE_URL}/ru/gamodzaxeba")
    expect(page.locator("html")).to_have_attribute("lang", "ru")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    expect(page.locator('a[href="/ru#coverage"]')).to_be_visible()
    for call in page.locator('a[href="tel:+995591314222"]').all():
        if CHECK_ANALYTICS:
            call.click()
        expect(call).to_be_visible()
    with page.expect_popup() as popup:
        page.get_by_role("link", name="WhatsApp", exact=True).click()
    expect(popup.value.get_by_text("Simulated WhatsApp handoff")).to_be_visible()
    assert "Здравствуйте" in parse_qs(urlsplit(popup.value.url).query)["text"][0]
    popup.value.close()
    if CHECK_ANALYTICS:
        calls = page.evaluate(
            """window.dataLayer.filter(entry => entry[0] === 'event' && entry[1] === 'call_click')
                .map(entry => entry[2].location)"""
        )
        assert calls == ["header", "visit_header", "visit_cta"], calls

    page.locator('header a[hreflang="ka"]').click()
    expect(page).to_have_url(f"{BASE_URL}/gamodzaxeba")
    expect(page.locator("html")).to_have_attribute("lang", "ka")
    page.locator('header a[hreflang="ru"]').click()
    expect(page).to_have_url(f"{BASE_URL}/ru/gamodzaxeba")
    page.locator('article nav a[href="/ru"]').click()
    expect(page).to_have_url(f"{BASE_URL}/ru")
    page.locator('header a[hreflang="ka"]').click()
    expect(page).to_have_url(f"{BASE_URL}/")
    expect(page.locator("html")).to_have_attribute("lang", "ka")


def check_initial_search_markup(browser):
    with browser.new_context(java_script_enabled=False) as context:
        page = context.new_page()
        page_sets = (
            {"ka": "/", "ru": "/ru", "en": "/en"},
            {"ka": "/gamodzaxeba", "ru": "/ru/gamodzaxeba", "en": "/en/gamodzaxeba"},
        )
        headings = {
            "/ru": "Физиотерапия и реабилитация на дому в Тбилиси",
            "/ru/gamodzaxeba": "Физиотерапевт на дом в Тбилиси",
            "/en": "Physiotherapy and Rehabilitation at Home in Tbilisi",
            "/en/gamodzaxeba": "Physiotherapist Home Visit in Tbilisi",
        }
        # Search titles (app/lib/locales.ts) are written for the queries people type, so they
        # differ from the on-page headings; check each in its own language.
        search_titles = {
            "/ru": "Физиотерапевт и реабилитолог на дом в Тбилиси",
            "/ru/gamodzaxeba": "Первый визит физиотерапевта на дом",
            "/en": "Physiotherapist Home Visits in Tbilisi",
            "/en/gamodzaxeba": "Your First Home Physiotherapy Visit",
        }
        titles = set()
        descriptions = set()
        for paths in page_sets:
            urls = {locale: f"{CANONICAL_HOME}{path.rstrip('/')}" for locale, path in paths.items()}
            for locale, path in paths.items():
                visit(page, path)
                expect(page.locator("html")).to_have_attribute("lang", locale)
                expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", urls[locale])
                for variant, url in urls.items():
                    expect(page.locator(f'link[rel="alternate"][hreflang="{variant}"]')).to_have_attribute("href", url)
                expect(page.locator('meta[name="robots"]')).not_to_have_attribute("content", re.compile("noindex"))
                titles.add(page.title())
                descriptions.add(page.locator('meta[name="description"]').get_attribute("content"))
                nodes = json.loads(page.locator('script[type="application/ld+json"]').text_content())["@graph"]

                if path in headings:
                    expect(page.locator("h1")).to_contain_text(headings[path])
                    assert search_titles[path] in page.title()
                    assert not re.search("[ა-ჰ]", page.locator("main").inner_text())
                for variant, destination in paths.items():
                    switch = page.locator(f'header a[hreflang="{variant}"]')
                    if variant == locale:
                        expect(switch).to_have_count(0)
                    else:
                        expect(switch).to_have_attribute("href", destination)

                if path == "/":
                    business = next(node for node in nodes if node["@type"] == "MedicalBusiness")
                    assert not {"availableService", "medicalSpecialty"} & business.keys()
                    assert all(area["@type"] in {"City", "Place"} for area in business["areaServed"])
                if path in page_sets[0].values():
                    expect(page.locator("#specialist ul li")).to_have_count(2)
                    expect(page.locator(f'a[href="{page_sets[1][locale]}"]')).to_be_visible()
                else:
                    breadcrumb = next(node for node in nodes if node["@type"] == "BreadcrumbList")
                    names = [item["name"] for item in breadcrumb["itemListElement"]]
                    expect(page.locator("article nav li a")).to_have_text(names[0])
                    expect(page.locator('article nav [aria-current="page"]')).to_contain_text(names[1])
                    expect(page.get_by_role("link", name="WhatsApp")).to_be_visible()
                    if locale == "ka":
                        expect(page.get_by_text("ბინაზე ფიზიოთერაპია გეგმური მომსახურებაა", exact=False)).to_contain_text("დარეკეთ 112-ზე")
        assert len(titles) == len(descriptions) == 6

        sitemap = context.request.get(f"{BASE_URL}/sitemap.xml")
        assert sitemap.ok
        entries = ElementTree.fromstring(sitemap.text())
        namespace = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
        locations = [entry.findtext(f"{namespace}loc") for entry in entries]
        static_pages = [
            CANONICAL_HOME,
            f"{CANONICAL_HOME}/gamodzaxeba",
            f"{CANONICAL_HOME}/blog",
            f"{CANONICAL_HOME}/ru",
            f"{CANONICAL_HOME}/ru/gamodzaxeba",
            f"{CANONICAL_HOME}/ru/blog",
            f"{CANONICAL_HOME}/en",
            f"{CANONICAL_HOME}/en/gamodzaxeba",
            f"{CANONICAL_HOME}/en/blog",
            *[
                f"{CANONICAL_HOME}{prefix}/rehabilitacia/{slug}"
                for prefix in ("", "/ru", "/en")
                for slug in REHABILITATION_SLUGS
            ],
        ]
        assert locations[: len(static_pages)] == static_pages, locations
        # Published blog posts follow the static pages; how many depends on the database.
        for location in locations[len(static_pages) :]:
            assert re.match(rf"{re.escape(CANONICAL_HOME)}(/ru|/en)?/blog/[^/]+$", location), location
        assert len(set(locations)) == len(locations)


def check_rehabilitation_pages(page):
    """Each condition page exists in all three languages and they point at one another."""
    for slug in REHABILITATION_SLUGS:
        paths = {"ka": f"/rehabilitacia/{slug}", "ru": f"/ru/rehabilitacia/{slug}", "en": f"/en/rehabilitacia/{slug}"}
        for locale, path in paths.items():
            visit(page, path)
            expect(page.locator("html")).to_have_attribute("lang", locale)
            expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", f"{CANONICAL_HOME}{path}")
            for variant, variant_path in paths.items():
                expect(page.locator(f'link[rel="alternate"][hreflang="{variant}"]')).to_have_attribute(
                    "href", f"{CANONICAL_HOME}{variant_path}"
                )
            expect(page.locator("h1")).to_have_count(1)
            expect(page.locator('a[href^="tel:"]').first).to_be_visible()

    # The homepage Conditions section links to the condition pages in its own language.
    for home, prefix in (("/", ""), ("/ru", "/ru"), ("/en", "/en")):
        visit(page, home)
        for slug in REHABILITATION_SLUGS:
            expect(page.locator(f'#conditions a[href="{prefix}/rehabilitacia/{slug}"]')).to_have_count(1)


def main():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_EXECUTABLE"),
            args=["--no-sandbox"],
        )
        check_initial_search_markup(browser)
        with browser.new_context() as context:
            check_rehabilitation_pages(context.new_page())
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
                context.route(f"{BASE_URL}/api/callback", fulfill_callback)
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.on(
                    "response",
                    lambda response: errors.append(f"{response.status} {response.url}")
                    if response.status >= 400
                    and "/qa-page-does-not-exist" not in response.url
                    and "/api/callback" not in response.url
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
                check_russian_journey(page)
                assert not errors, errors
                print(f"Visitor journeys passed at {width}×{height}")


if __name__ == "__main__":
    main()
