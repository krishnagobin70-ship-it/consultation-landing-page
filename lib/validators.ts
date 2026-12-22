import type { LeadData } from "./submitLead";
import { SITE_COPY } from "./content";

export type FieldName = keyof Omit<LeadData, "companyWebsite">;
export type ValidationErrors = Partial<Record<FieldName, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const whatsappPattern = /^\+?[\d\s()-]+$/;

function looksLikeUrl(value: string) {
  if (!value.trim()) return true;

  try {
    const normalized = /^https?:\/\//i.test(value)
      ? value
      : `https://${value}`;
    const url = new URL(normalized);
    return url.hostname.includes(".") && !url.hostname.startsWith(".");
  } catch {
    return false;
  }
}

export function validateField(name: FieldName, value: string): string {
  const clean = value.trim();
  const copy = SITE_COPY.form.validation;

  if (name === "fullName" && !clean) return copy.fullName;
  if (name === "email") {
    if (!clean) return copy.emailRequired;
    if (!emailPattern.test(clean)) return copy.emailInvalid;
  }
  if (name === "whatsapp") {
    if (!clean) return copy.whatsappRequired;
    const digitCount = clean.replace(/\D/g, "").length;
    if (!whatsappPattern.test(clean) || digitCount < 7) {
      return copy.whatsappInvalid;
    }
  }
  if (name === "businessName" && !clean) {
    return copy.businessName;
  }
  if (name === "website" && !looksLikeUrl(clean)) {
    return copy.website;
  }

  return "";
}

export function validateLead(data: LeadData): ValidationErrors {
  const fields: FieldName[] = [
    "fullName",
    "email",
    "whatsapp",
    "businessName",
    "website",
    "message",
  ];

  return fields.reduce<ValidationErrors>((errors, field) => {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
    return errors;
  }, {});
}
