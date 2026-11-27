import { profile } from "@/data/profile";
import { coreStack } from "@/data/skills";

/**
 * URL pública do site (sem barra no final). Defina NEXT_PUBLIC_SITE_URL no
 * ambiente de produção (ex.: na Vercel) — ela vira a URL canônica, a base das
 * imagens de compartilhamento, do sitemap e do robots.txt.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const siteTitle = `${profile.name} — ${profile.role}`;

/** ~155 caracteres: o que aparece abaixo do título no resultado do Google. */
export const siteDescription =
  "Engenheiro de Software Full Stack em Suzano, SP, 100% remoto. Desenvolvo produtos web de ponta a ponta com Angular, Next.js, Laravel, Java e Go.";

export const siteKeywords = [
  profile.name,
  "engenheiro de software",
  "desenvolvedor full stack",
  "desenvolvedor full stack remoto",
  "programador freelancer",
  "desenvolvimento de sistemas sob medida",
  "Suzano",
  "Mogi das Cruzes",
  "São Paulo",
  ...coreStack,
];
