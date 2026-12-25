import Script from "next/script";
import { IS_INDEXABLE, TOP_GE_SITE_ID } from "../lib/site";

/**
 * TOP.GE rating counter (www.top.ge), the Georgian site rating.
 *
 * TOP.GE's rules: the counter badge must be visible, unchanged, once per page, and only on the
 * registered site. So it renders only on the live site (not staging or previews, which would
 * count our own visits and put the code on another host), only once the site ID is set, and as
 * a small strip under the page in the footer colour.
 *
 * The markup is TOP.GE's own async code. Two deliberate choices:
 * - It lives in the root layout, not inside <Footer>: the layout persists across client-side
 *   navigation, and counter.js keeps a reference to the badge it inserts and re-counts on every
 *   history.pushState, so the badge must not be unmounted when the page changes.
 * - The script loads with `lazyOnload` (after the page's load event, in idle time), so it never
 *   delays the page. counter.js looks the container up as soon as it runs, and by then the
 *   server-rendered container is long in the DOM.
 * /admin has its own layout, so the counter never appears there.
 */
export default function TopGeCounter() {
  if (!IS_INDEXABLE || !TOP_GE_SITE_ID) return null;

  return (
    <div className="flex justify-center bg-[#2C6B8E] pb-4">
      {/* TOP.GE ASYNC COUNTER CODE */}
      <div
        id="top-ge-counter-container"
        data-site-id={TOP_GE_SITE_ID}
        className="min-h-[31px]"
        suppressHydrationWarning
      />
      <Script src="https://counter.top.ge/counter.js" strategy="lazyOnload" />
      {/* / END OF TOP.GE COUNTER CODE */}
    </div>
  );
}
