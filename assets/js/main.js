import { initNavigation } from "./navigation.js";
import { initAccordions } from "./accordion.js";
import { initAnimations } from "./animations.js";
import { initTracking } from "./tracking.js";
import { initWhatsAppLinks } from "./whatsapp.js";
import { initForms } from "./forms.js";
import { initConsent } from "./consent.js";
import { CONTACT, SOCIAL } from "./config.js";

document.documentElement.classList.add("js");
function createIconLink({ className, href, icon, label }) {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);

  const image = document.createElement("img");
  image.src = icon;
  image.alt = "";
  image.width = 48;
  image.height = 48;
  link.append(image);
  return link;
}

function initContactDock() {
  if (document.querySelector("[data-contact-dock]")) return;

  const message = encodeURIComponent(CONTACT.defaultMessage);
  const whatsapp = createIconLink({
    className: "contact-dock__whatsapp",
    href: `https://wa.me/${CONTACT.whatsappNumber}?text=${message}`,
    icon: "/assets/icons/social/whatsapp.svg",
    label: "Conversar com a InFlowIA pelo WhatsApp em nova aba",
  });
  whatsapp.dataset.trackEvent = "whatsapp_click";
  whatsapp.dataset.trackLocation = "floating_button";

  const dock = document.createElement("aside");
  dock.className = "contact-dock";
  dock.dataset.contactDock = "";
  dock.setAttribute("aria-label", "Contato pelo WhatsApp");
  dock.append(whatsapp);
  document.body.append(dock);
}

function initFooterSocialLinks() {
  const footer = document.querySelector(".site-footer");
  if (!footer || footer.querySelector("[data-footer-social]")) return;

  footer.querySelector('a[href*="instagram.com"]')?.remove();

  const social = document.createElement("nav");
  social.className = "site-footer__social";
  social.dataset.footerSocial = "";
  social.setAttribute("aria-label", "Redes sociais");

  const title = document.createElement("span");
  title.textContent = "Siga a InFlowIA";
  social.append(title);

  for (const [network, href, icon] of [
    ["Instagram", SOCIAL.instagram, "/assets/icons/social/instagram.svg"],
    ["Facebook", SOCIAL.facebook, "/assets/icons/social/facebook.svg"],
  ]) {
    if (!href) continue;
    social.append(createIconLink({
      className: "site-footer__social-link",
      href,
      icon,
      label: `Abrir ${network} da InFlowIA em nova aba`,
    }));
  }

  footer.querySelector(".site-footer__bottom")?.before(social);
}

for (const initialize of [initNavigation, initAccordions, initAnimations, initConsent, initContactDock, initFooterSocialLinks, initTracking, initWhatsAppLinks, initForms]) {
  try { initialize(); } catch { /* Cada melhoria é isolada para preservar conteúdo e navegação essenciais. */ }
}
