/** Único ponto de edição dos dados institucionais. null = aguardando confirmação. */
export const company: {
  name: string;
  shortName: string;
  wordmark: { title: string; subtitle: string; logoPath: string | null };
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  businessHours: string | null;
  siteUrl: string | null;
  socialLinks: { label: string; url: string }[];
} = {
  name: "Beluga Moldes e Utilidades",
  shortName: "Beluga",
  wordmark: {
    title: "beluga",
    subtitle: "MOLDES E UTILIDADES",
    logoPath: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/icon.svg",
  },
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || null, // Substituir por DDI + DDD + número, somente dígitos.
  email: process.env.NEXT_PUBLIC_EMAIL || null, // Substituir pelo e-mail comercial confirmado.
  address: null, // Substituir pelo endereço comercial confirmado.
  businessHours: null, // Substituir pelos horários reais.
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    (process.env.CONTEXT === "production" ? process.env.URL : null) ||
    null, // URL absoluta do domínio publicado; nunca inventar um domínio.
  socialLinks: [], // Adicionar somente perfis oficiais confirmados.
};

export const navigation = [
  { label: "Início", href: "/" },
  { label: "A Beluga", href: "/sobre/" },
  { label: "Soluções industriais", href: "/solucoes/" },
  { label: "Catálogo", href: "/produtos/" },
  { label: "Revenda", href: "/revendedores/" },
  { label: "Contato", href: "/contato/#canais" },
];
