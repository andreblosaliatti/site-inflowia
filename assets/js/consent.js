import { CONSENT_STORAGE_KEY, INTEGRATIONS } from "./config.js";

const defaults = Object.freeze({ necessary: true, analytics: false, marketing: false });

function readConsent() {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) || "null") }; } catch { return { ...defaults }; }
}

function saveConsent(consent) {
  try { localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent)); } catch { /* Preferências são opcionais. */ }
}

function applyConsent(consent) {
  document.documentElement.dataset.consentAnalytics = consent.analytics ? "granted" : "denied";
  document.documentElement.dataset.consentMarketing = consent.marketing ? "granted" : "denied";
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: "consent_update", analytics_storage: consent.analytics ? "granted" : "denied", ad_storage: consent.marketing ? "granted" : "denied" });
  if (consent.analytics && /^GTM-[\w-]+$/.test(INTEGRATIONS.gtmContainerId)) loadGtm(INTEGRATIONS.gtmContainerId);
}

function loadGtm(containerId) {
  if (document.querySelector("script[data-gtm-container]")) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  script.dataset.gtmContainer = containerId;
  document.head.append(script);
}

export function initConsent() {
  const banner = document.querySelector("[data-consent-banner]");
  const panel = document.querySelector("[data-consent-panel]");
  const consent = readConsent();
  const hasChoice = (() => { try { return localStorage.getItem(CONSENT_STORAGE_KEY) !== null; } catch { return false; } })();
  applyConsent(consent);
  if (!banner || !panel) return;
  banner.hidden = hasChoice;
  const sync = () => { panel.querySelector("[name=analytics]").checked = consent.analytics; panel.querySelector("[name=marketing]").checked = consent.marketing; };
  const close = () => { banner.hidden = true; panel.hidden = true; };
  document.querySelectorAll("[data-open-consent]").forEach((button) => button.addEventListener("click", () => { sync(); panel.hidden = false; }));
  banner.querySelector("[data-consent-accept]")?.addEventListener("click", () => { Object.assign(consent, { analytics: true, marketing: true }); saveConsent(consent); applyConsent(consent); close(); });
  banner.querySelector("[data-consent-reject]")?.addEventListener("click", () => { Object.assign(consent, defaults); saveConsent(consent); applyConsent(consent); close(); });
  panel.querySelector("form")?.addEventListener("submit", (event) => { event.preventDefault(); Object.assign(consent, { necessary: true, analytics: panel.querySelector("[name=analytics]").checked, marketing: panel.querySelector("[name=marketing]").checked }); saveConsent(consent); applyConsent(consent); close(); });
}
