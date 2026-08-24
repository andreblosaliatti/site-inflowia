import { initNavigation } from "./navigation.js";
import { initAccordions } from "./accordion.js";
import { initAnimations } from "./animations.js";
import { initTracking } from "./tracking.js";
import { initWhatsAppLinks } from "./whatsapp.js";
import { initForms } from "./forms.js";
import { initConsent } from "./consent.js";

document.documentElement.classList.add("js");

for (const initialize of [initNavigation, initAccordions, initAnimations, initConsent, initTracking, initWhatsAppLinks, initForms]) {
  try { initialize(); } catch { /* Cada melhoria é isolada para preservar conteúdo e navegação essenciais. */ }
}
