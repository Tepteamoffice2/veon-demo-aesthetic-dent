// Mobile menu (native popover: works without JS, Esc and light dismiss built in) and the bottom call bar (R-102).
const menu = document.getElementById("site-menu") as (HTMLElement & { hidePopover?: () => void }) | null;
if (menu) {
  menu.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement).closest("a[href^='#']");
    if (!a || typeof menu.hidePopover !== "function") return;
    // Closing the top-layer popover cancels the browser's own anchor scroll, so scroll explicitly after closing.
    const id = a.getAttribute("href")!.slice(1);
    const target = id ? document.getElementById(id) : null;
    e.preventDefault();
    menu.hidePopover();
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ block: "start" });
        history.pushState(null, "", `#${id}`);
      }, 0);
    }
  });
}

// The call bar is in the page from the start (space reserved under it); with JS it slides in after the first screen.
const bar = document.getElementById("callbar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  bar.classList.add("is-hidden");
  const io = new IntersectionObserver(([entry]) => {
    const past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    bar.classList.toggle("is-hidden", !past);
    bar.toggleAttribute("inert", !past);
  }, { threshold: 0 });
  io.observe(hero);
}
