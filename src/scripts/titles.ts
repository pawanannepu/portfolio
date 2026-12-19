/**
 * Types and erases the job titles on Home, one after the other, without end. The page arrives with
 * the first title in place, and it stays still for people who ask their device for less motion.
 */
import { jobTitles } from "../site";

const typing = 80; // milliseconds per letter
const erasing = 40;
const reading = 1800; // with the whole title in place
const between = 400; // with nothing but the cursor

const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

async function run(role: HTMLElement, text: HTMLElement, cursor: HTMLElement) {
  // The cursor is one letter wide. A title that would wrap moves the page, so it is left out.
  const fits = (title: string) =>
    (title.length + 1) * cursor.offsetWidth <= role.getBoundingClientRect().width;

  for (let turn = 0; ; turn = (turn + 1) % jobTitles.length) {
    const title = jobTitles[turn] ?? "";
    if (turn > 0 && !fits(title)) continue;

    for (let end = text.textContent.length + 1; end <= title.length; end++) {
      text.textContent = title.slice(0, end);
      await wait(typing);
    }
    cursor.classList.add("blink");
    await wait(reading);
    cursor.classList.remove("blink");
    for (let end = title.length - 1; end >= 0; end--) {
      text.textContent = title.slice(0, end);
      await wait(erasing);
    }
    await wait(between);
  }
}

const role = document.querySelector<HTMLElement>(".role");
const text = role?.querySelector<HTMLElement>(".typed");
const cursor = role?.querySelector<HTMLElement>(".cursor");

if (role && text && cursor && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  cursor.hidden = false;
  void run(role, text, cursor);
}
