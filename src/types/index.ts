export type SocialLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  workMode?: string; // ex.: "Somente remoto"
  available?: boolean; // exibe o selo "Disponível para projetos e vagas"
  summary: string;
  about: string[];
  email: string;
  phone?: string; // formato livre; usado também para o link do WhatsApp
  resumeUrl?: string;
  photo?: string; // caminho em /public, ex.: "/foto.jpg"
  socials: SocialLink[];
};

export type Experience = {
  company: string;
  companyUrl?: string; // site oficial da empresa
  links?: SocialLink[]; // produtos públicos em que trabalhou, ex.: { label: "Conferi Laudo", href: "https://..." }
  role: string;
  start: string; // "2023-03"
  end?: string; // undefined = atual
  location?: string;
  description: string;
  highlights: string[];
  stack: string[];
};

export type Project = {
  title: string;
  /** Rótulo curto de contexto, ex.: "SaaS em produção", "TCC · Fatec" */
  context?: string;
  year?: string;
  status?: "Em produção" | "Em evolução" | "Concluído";
  platform?: string; // ex.: "Web", "Desktop", "Web · WhatsApp"
  description: string;
  /** 2–3 destaques técnicos ou de produto */
  highlights?: string[];
  stack: string[];
  /** Links públicos (repositório, site, download...) */
  links?: SocialLink[];
  image?: string;
  featured?: boolean;
};
