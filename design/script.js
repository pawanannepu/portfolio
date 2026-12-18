// Replaces the page size in the footer with what this visit really downloaded.
// The number in the HTML is the fallback, so the page works without this file.
addEventListener("load", () => {
  const files = [
    ...performance.getEntriesByType("navigation"),
    ...performance.getEntriesByType("resource"),
  ];
  const own = files.filter((f) => new URL(f.name).origin === location.origin);
  const bytes = own.reduce((sum, f) => sum + f.encodedBodySize, 0);
  if (location.protocol.startsWith("http") && bytes > 0) {
    document.getElementById("bytes").textContent = bytes.toLocaleString("en-US");
  }
});
