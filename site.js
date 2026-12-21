const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});

const sections = [...nav.querySelectorAll("a")].map((link) => [
  link,
  document.querySelector(link.hash),
]);
function updateNav() {
  let current = sections[0][0];
  for (const [link, section] of sections) {
    if (section.getBoundingClientRect().top <= 110) current = link;
  }
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2
  ) {
    current = sections.at(-1)[0];
  }
  for (const [link] of sections) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

const dialog = document.querySelector("dialog");
if (dialog.showModal) {
  for (const card of document.querySelectorAll(".cards article")) {
    const summary = card.querySelector("summary");
    const title = card.querySelector("h3");
    summary.setAttribute(
      "aria-label",
      "Project details for " + title.textContent,
    );
    summary.setAttribute("aria-haspopup", "dialog");
    summary.onclick = (e) => {
      e.preventDefault();
      const content = document.createElement("section");
      const heading = title.cloneNode(true);
      heading.id = "project-title";
      content.append(card.querySelector("small").cloneNode(true), heading);
      for (const p of card.querySelectorAll("details p"))
        content.append(p.cloneNode(true));
      dialog
        .querySelector("div")
        .replaceChildren(card.querySelector("img").cloneNode(), content);
      dialog.showModal();
      dialog.scrollTop = 0;
    };
  }
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
}

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  hour: "2-digit",
  minute: "2-digit",
});
function showTime() {
  document.querySelector("#time").textContent = localTime.format(new Date());
}
showTime();
setInterval(showTime, 15000);
