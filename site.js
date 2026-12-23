// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const labelTheme = () => {
  themeToggle.textContent = root.classList.contains("dark") ? "Light" : "Dark";
};
themeToggle.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.theme = root.classList.contains("dark") ? "dark" : "light";
  labelTheme();
});
labelTheme();

// Home: highlight the section being read
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
if (navLinks.length) {
  const markSection = () => {
    const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
    let current = navLinks[0];
    for (const link of navLinks) {
      const section = document.querySelector(link.hash);
      if (section.getBoundingClientRect().top <= 140) current = link;
    }
    if (atEnd && scrollY > 0) current = navLinks.at(-1);
    navLinks.forEach((link) => link.classList.toggle("active", link === current));
  };
  addEventListener("scroll", markSection, { passive: true });
  markSection();
}

// Publications: years open on click; one button opens or closes them all
const years = [...document.querySelectorAll("details.year")];
const toggleYears = document.getElementById("toggle-years");
const allOpen = () => years.every((year) => year.open);
const labelYears = () => {
  toggleYears.textContent = allOpen() ? "Collapse all" : "Expand all";
};
toggleYears.addEventListener("click", () => {
  const open = !allOpen();
  years.forEach((year) => (year.open = open));
});
years.forEach((year) => year.addEventListener("toggle", labelYears));
labelYears();

// A link such as index.html#2024 opens that year
const openFromHash = () => {
  const year = years.find((el) => el.id === location.hash.slice(1));
  if (!year) return;
  year.open = true;
  year.scrollIntoView();
};
addEventListener("hashchange", openFromHash);
openFromHash();

// Cite: show the paper's BibTeX in a dialog, ready to copy
const citeDialog = document.getElementById("cite-dialog");
const citeText = document.getElementById("cite-text");
const citeCopy = document.getElementById("cite-copy");
document.querySelectorAll(".cite").forEach((button) =>
  button.addEventListener("click", () => {
    citeText.textContent = button.closest(".paper").querySelector(".bibtex").textContent;
    citeCopy.textContent = "Copy BibTeX";
    citeDialog.showModal();
  })
);
citeCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citeText.textContent);
    citeCopy.textContent = "Copied";
  } catch {
    // Clipboard blocked: select the text so it can be copied by hand
    getSelection().selectAllChildren(citeText);
    citeCopy.textContent = "Press Ctrl+C to copy";
  }
});
document.getElementById("cite-close").addEventListener("click", () => citeDialog.close());
citeDialog.addEventListener("click", (event) => {
  if (event.target === citeDialog) citeDialog.close();
});
