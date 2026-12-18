import { goatcounterCode } from "../site";

// Puts what this page really weighs in the footer. The number in the HTML comes from the build, and
// stays when a size is unknown: browsers report 0 for files they already had.
addEventListener("load", () => {
  const files = [
    ...performance.getEntriesByType("navigation"),
    ...performance.getEntriesByType("resource"),
  ] as PerformanceResourceTiming[];
  const sizes = new Map(
    files
      .filter((file) => new URL(file.name).origin === location.origin)
      .map((file) => [file.name, file.encodedBodySize]),
  );
  const footer = document.getElementById("bytes");
  if (!footer || sizes.size === 0 || [...sizes.values()].includes(0)) return;
  const bytes = [...sizes.values()].reduce((sum, size) => sum + size, 0);
  footer.textContent = bytes.toLocaleString("en-US");
});

// Counts visits and clicks on outside links. No cookies, nothing stored, and no outside script, so
// the number in the footer stays true. See docs/specs/0005-visitor-analytics.md.
const counting =
  goatcounterCode !== "" &&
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
