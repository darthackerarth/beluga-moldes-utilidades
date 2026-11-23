import { company } from "@/config/company";

export function whatsappUrl(
  subject = "Olá! Gostaria de conhecer as soluções da Beluga.",
) {
  const number = company.whatsapp?.replace(/\D/g, "");
  return number && /^\d{12,15}$/.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(subject)}`
    : null;
}

export function emailUrl(subject = "Informações sobre a Beluga") {
  return company.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(company.email)
    ? `mailto:${company.email}?subject=${encodeURIComponent(subject)}`
    : null;
}
