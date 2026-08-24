import { CONTACT } from "./config.js";

export function buildWhatsAppUrl(message) {
  const number = CONTACT.whatsappNumber.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(number)) return null;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function initWhatsAppLinks() {
  const links = document.querySelectorAll("a[data-whatsapp-message]");

  for (const link of links) {
    if (!(link instanceof HTMLAnchorElement)) continue;
    const message = link.dataset.whatsappMessage?.trim() || CONTACT.defaultMessage;
    const url = buildWhatsAppUrl(message);
    if (url) link.href = url;
  }
}
