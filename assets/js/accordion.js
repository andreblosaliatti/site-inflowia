export function initAccordions() {
  const accordions = document.querySelectorAll("[data-accordion]");

  for (const accordion of accordions) {
    const buttons = accordion.querySelectorAll("button[aria-controls]");

    for (const button of buttons) {
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      const indicator = button.querySelector("span[aria-hidden='true']");
      if (!(panel instanceof HTMLElement)) continue;

      const update = (expanded) => {
        button.setAttribute("aria-expanded", String(expanded));
        panel.hidden = !expanded;
        if (indicator) indicator.textContent = expanded ? "−" : "+";
      };

      update(button.getAttribute("aria-expanded") === "true");
      button.addEventListener("click", () => update(button.getAttribute("aria-expanded") !== "true"));
    }
  }
}
