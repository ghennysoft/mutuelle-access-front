import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


/**
 * Formate un montant avec séparateur de milliers + devise.
 * @param {number|string} value
 * @param {'CDF'|'USD'} currency
 * @returns {string}
 */
export const fmt = (value, currency = "CDF") => {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return `0 ${currency}`;
  return `${n.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} ${currency}`;
};

/**
 * Formate un nombre (sans devise).
 */
export const fmtNumber = (value) => {
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n.toLocaleString("fr-FR") : "0";
};

/**
 * Formate une date (fr-FR).
 */
export const fmtDate = (value) => {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
};