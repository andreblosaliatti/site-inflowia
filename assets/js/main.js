import { initNavigation } from "./navigation.js";
import { initAccordions } from "./accordion.js";
import { initAnimations } from "./animations.js";

document.documentElement.classList.add("js");

const initializers = [initNavigation, initAccordions, initAnimations];

for (const initialize of initializers) {
  try {
    initialize();
  } catch {
    // Cada melhoria é isolada para preservar conteúdo e navegação essenciais.
  }
}
