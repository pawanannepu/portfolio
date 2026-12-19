/** The Share button of the resume: the share menu of the device, or else a copy of the address. */
const button = document.querySelector<HTMLButtonElement>(".share");

async function share(button: HTMLButtonElement) {
  const { href: url } = new URL(location.pathname, location.origin);
  if ("share" in navigator) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      // Closing the menu is not a failure
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    button.textContent = "Copied";
    setTimeout(() => (button.textContent = "Share"), 2000);
  } catch {
    prompt("Copy this link:", url);
  }
}

if (button) {
  button.hidden = false;
  button.addEventListener("click", () => void share(button));
}
