const languageLink = document.getElementById("language");
const isHome = document.body.dataset.page === "home";

if (isHome) {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  function updateLanguageLink() {
    const offset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 2;
    const anchor = sections.find(section => "#" + section.id === location.hash);
    let current = sections.filter(section => section.getBoundingClientRect().top <= offset).pop();
    if (anchor && anchor.getBoundingClientRect().top >= offset - 4 &&
        anchor.getBoundingClientRect().top < window.innerHeight) {
      current = anchor;
    } else if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    languageLink.hash = current && current.id !== "home" ? current.id : "";
  }
  window.addEventListener("scroll", updateLanguageLink, { passive: true });
  window.addEventListener("hashchange", updateLanguageLink);
  window.addEventListener("pageshow", updateLanguageLink);
  languageLink.addEventListener("focus", updateLanguageLink);
} else {
  function restoreEntry() {
    const entry = document.getElementById(location.hash.slice(1));
    languageLink.hash = entry ? location.hash : "";
    if (!entry) return;
    const details = entry.closest("details") || entry.querySelector(":scope > .member-info > details");
    if (details) details.open = true;
  }
  for (const details of document.querySelectorAll("main details")) {
    details.addEventListener("toggle", () => {
      const entry = details.closest("[id]");
      if (details.open) {
        languageLink.hash = entry.id;
      } else if (languageLink.hash === "#" + entry.id) {
        languageLink.hash = "";
      }
    });
  }
  window.addEventListener("hashchange", restoreEntry);
  restoreEntry();
}
