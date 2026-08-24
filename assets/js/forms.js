import { CONTACT, INTEGRATIONS } from "./config.js";
import { getUtmParameters, trackEvent } from "./tracking.js";
import { buildWhatsAppUrl } from "./whatsapp.js";

const constraints = {
  name: [2, 80, "Informe seu nome entre 2 e 80 caracteres."],
  industry: [2, 100, "Informe o ramo da empresa entre 2 e 100 caracteres."],
  company: [2, 120, "Informe a empresa entre 2 e 120 caracteres."],
  whatsapp: [8, 20, "Informe um WhatsApp válido."],
  interest: [1, 80, "Selecione um interesse."],
  message: [10, 1500, "Descreva o objetivo com 10 a 1500 caracteres."],
};

function endpointAvailable() {
  return /^https:\/\/formspree\.io\/f\/[\w-]+$/i.test(INTEGRATIONS.formspreeEndpoint);
}

function showStatus(form, type, message) {
  const status = form.querySelector("[data-form-status]");
  if (!status) return;
  status.hidden = false;
  status.className = `form-status form-status--${type}`;
  status.textContent = message;
}

function setFieldError(field, message = "") {
  const error = document.getElementById(`${field.id}-error`);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
}

function validate(form) {
  let valid = true;
  for (const [name, [min, max, message]] of Object.entries(constraints)) {
    const field = form.elements.namedItem(name);
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement)) continue;
    const value = field.value.trim();
    const digits = name === "whatsapp" ? value.replace(/\D/g, "") : value;
    const length = digits.length;
    const invalid = !value || length < min || length > max;
    setFieldError(field, invalid ? message : "");
    valid &&= !invalid;
  }
  return valid;
}

function fillHiddenFields(form) {
  const values = { page_url: window.location.href, page_type: document.body.dataset.pageType || "home", service: document.body.dataset.service || "", ...getUtmParameters() };
  for (const [name, value] of Object.entries(values)) {
    const input = form.elements.namedItem(name);
    if (input instanceof HTMLInputElement) input.value = value;
  }
}

export function initForms() {
  document.querySelectorAll("form[data-lead-form]").forEach((form) => {
    let started = false;
    form.addEventListener("focusin", () => {
      if (started) return;
      started = true;
      trackEvent("form_start", { page_type: document.body.dataset.pageType || "home", service: document.body.dataset.service || "", form_id: form.id });
    });
    form.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLSelectElement) setFieldError(event.target);
    });
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!validate(form)) { showStatus(form, "error", "Revise os campos indicados antes de enviar."); return; }
      if (!endpointAvailable()) {
        showStatus(form, "error", "O envio direto ainda não está disponível. Fale conosco pelo WhatsApp.");
        return;
      }
      const button = form.querySelector("button[type=submit]");
      if (!(button instanceof HTMLButtonElement) || button.disabled) return;
      fillHiddenFields(form);
      button.disabled = true;
      button.textContent = "Enviando…";
      showStatus(form, "sending", "Enviando sua mensagem…");
      try {
        const response = await fetch(INTEGRATIONS.formspreeEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!response.ok) throw new Error("submission_failed");
        form.reset();
        showStatus(form, "success", "Mensagem enviada. Em breve entraremos em contato.");
        trackEvent("form_submit", { page_type: document.body.dataset.pageType || "home", service: document.body.dataset.service || "", form_id: form.id, lead_source: "site" });
      } catch {
        const url = buildWhatsAppUrl(CONTACT.defaultMessage);
        showStatus(form, "error", "Não foi possível enviar agora. Tente novamente ou fale conosco pelo WhatsApp.");
        if (url) form.querySelector("[data-form-whatsapp]")?.setAttribute("href", url);
      } finally {
        button.disabled = false;
        button.textContent = "Enviar mensagem";
      }
    });
  });
}
