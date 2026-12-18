import { goatcounterCode } from "../site";

// Counts visits and clicks on outside links. No cookies, nothing stored, and no outside script.
// The layout leaves this file out until there is a code. See docs/specs/0005-visitor-analytics.md.
const counting =
  location.origin === new URL(import.meta.env.SITE).origin &&
  !navigator.webdriver &&
  !(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl;

function count(name: string, isEvent: boolean) {
  const query = new URLSearchParams({
    p: name,
    t: document.title,
    r: isEvent ? "" : document.referrer,
    s: [screen.width, screen.height, devicePixelRatio].join(),
    e: String(isEvent),
  });
  navigator.sendBeacon(`https://${goatcounterCode}.goatcounter.com/count?${query}`);
}

function countClick(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!link || event.button > 1) return;
  if (link.origin === location.origin && !link.hasAttribute("download")) return;
  count(link.getAttribute("aria-label") ?? link.textContent.trim(), true);
}

if (counting) {
  count(location.pathname, false);
  addEventListener("click", countClick);
  addEventListener("auxclick", countClick); // the middle button, which opens a new tab
}
