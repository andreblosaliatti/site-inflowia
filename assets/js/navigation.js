const DESKTOP_QUERY = "(min-width: 64rem)";

export function initNavigation() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  const header = document.querySelector("[data-site-header]");

  if (!(toggle instanceof HTMLButtonElement) || !(navigation instanceof HTMLElement)) return;

  const desktop = window.matchMedia(DESKTOP_QUERY);
  const focusableLinks = [...navigation.querySelectorAll("a[href]")];
  const dropdowns = [...navigation.querySelectorAll("details")];

  function closeDropdowns() {
    dropdowns.forEach((dropdown) => dropdown.removeAttribute("open"));
  }

  function setMenuState(isOpen, restoreFocus = false) {
    const shouldOpen = isOpen && !desktop.matches;
    toggle.setAttribute("aria-expanded", String(shouldOpen));
    toggle.setAttribute("aria-label", shouldOpen ? "Fechar menu principal" : "Abrir menu principal");
    navigation.classList.toggle("is-open", shouldOpen);
    document.body.classList.toggle("nav-open", shouldOpen);

    if (shouldOpen) focusableLinks[0]?.focus();
    if (!shouldOpen && restoreFocus) toggle.focus();
  }

  toggle.addEventListener("click", () => {
    setMenuState(toggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeDropdowns();
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeDropdowns();
      setMenuState(false, true);
    } else if (event.key === "Escape") {
      closeDropdowns();
    }
  });

  desktop.addEventListener("change", () => setMenuState(false));

  if (header instanceof HTMLElement) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }
}
