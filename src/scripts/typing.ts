/**
 * Types and erases the words of src/components/Typed.astro, one after the other, without end. The
 * page arrives with the first word in place, and it stays still for people who ask their device for
 * less motion.
 */
const typing = 80; // milliseconds per letter
const erasing = 40;
const reading = 1800; // with the whole word in place
const between = 400; // with nothing but the cursor

const wait = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

/** The lists that Typed.astro leaves on the element. */
const list = (json: string | undefined) => JSON.parse(json ?? "[]") as string[];

async function run(line: HTMLElement, text: HTMLElement, cursor: HTMLElement) {
  const words = list(text.dataset.words);
  const colors = list(text.dataset.colors);

  // A word that is too long for the line is left out. Trying it on takes no time on screen.
  const fits = (word: string) => {
    const now = text.textContent;
    text.textContent = word;
    const fit = line.scrollWidth <= line.clientWidth;
    text.textContent = now;
    return fit;
  };

  for (let turn = 0; ; turn = (turn + 1) % words.length) {
    const word = words[turn] ?? "";
    if (turn > 0 && !fits(word)) continue;

    const color = colors[turn];
    if (color) text.parentElement?.style.setProperty("--ink", color);

    for (let end = text.textContent.length + 1; end <= word.length; end++) {
      text.textContent = word.slice(0, end);
      await wait(typing);
    }
    cursor.classList.add("blink");
    await wait(reading);
    cursor.classList.remove("blink");
    for (let end = word.length - 1; end >= 0; end--) {
      text.textContent = word.slice(0, end);
      await wait(erasing);
    }
    await wait(between);
  }
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const text of document.querySelectorAll<HTMLElement>(".typed")) {
    const line = text.closest<HTMLElement>(".one-line");
    const cursor = text.parentElement?.querySelector<HTMLElement>(".cursor");
    if (!line || !cursor) continue;
    cursor.hidden = false;
    void run(line, text, cursor);
  }
}
