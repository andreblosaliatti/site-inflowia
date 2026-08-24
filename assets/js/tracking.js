import { INTEGRATIONS } from "./config.js";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const sessionKey = "inflowia_utm_v1";

function optionalTrackingAllowed() {
  return document.documentElement.dataset.consentAnalytics === "granted";
}

function safeSessionStorage() {
  try { return window.sessionStorage; } catch { return null; }
}

export function getUtmParameters() {
  const storage = safeSessionStorage();
  const values = {};
  const params = new URLSearchParams(window.location.search);

  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) values[key] = value.slice(0, 250);
  }

  if (Object.keys(values).length && storage) storage.setItem(sessionKey, JSON.stringify(values));
  if (Object.keys(values).length || !storage) return values;

  try { return JSON.parse(storage.getItem(sessionKey) || "{}"); } catch { return {}; }
}

export function trackEvent(eventName, parameters = {}) {
  if (!eventName || !optionalTrackingAllowed()) return;
  const detail = { event: eventName, ...parameters };
  window.dispatchEvent(new CustomEvent("inflowia:track", { detail }));
  if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
}

function getElementParameters(element) {
  const href = element.getAttribute("href") || "";
  return {
    cta_label: element.dataset.trackLabel || element.textContent?.trim() || "",
    cta_location: element.dataset.trackLocation || element.closest("section")?.id || "home",
    destination: element.dataset.trackDestination || href,
    destination_type: href.startsWith("mailto:") ? "email" : href.startsWith("tel:") ? "phone" : href.startsWith("http") ? "external" : "internal",
    page_type: document.body.dataset.pageType || "home",
    service: document.body.dataset.service || "",
  };
}

export function initTracking() {
  getUtmParameters();
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest("[data-track-event]");
    if (!(target instanceof HTMLElement)) return;
    const name = target.dataset.trackEvent === "whatsapp_click" ? "whatsapp_click" : "cta_click";
    trackEvent(name, getElementParameters(target));
  });

  if (!INTEGRATIONS.gtmContainerId || INTEGRATIONS.gtmContainerId.startsWith("[")) return;
}
