import type { Experience } from "@/types";

// Ordem: mais recente primeiro
export const experiences: Experience[] = [
  {
    company: "Newgo Tecnologia",
    companyUrl: "https://newgo.com.br/",
    role: "Engenheiro de Software Full Stack (PJ)",
    start: "2025-06",
    description:
      "Consultoria, desenvolvimento e criação de produtos de software, alocado em um grande cliente do setor de vistorias veiculares.",
    highlights: [
      "Desenvolvimento do Conferi Laudo, plataforma white label para emissão de laudos de vistoria veicular.",
      "Atuação de ponta a ponta: front-end em Angular e Next.js, back-end em Laravel e infraestrutura com Docker, Nginx e AWS.",
    ],
    links: [{ label: "Conferi Laudo", href: "https://conferilaudo.com.br/home/" }],
    stack: ["Angular", "Next.js", "Laravel", "Redis", "Docker", "Nginx", "AWS"],
  },
  {
    company: "Newgo Tecnologia",
    companyUrl: "https://newgo.com.br/",
    role: "Estagiário de Desenvolvimento",
    start: "2023-08",
    end: "2025-06",
    description:
      "Fábrica de software e consultoria de TI: sistemas sob medida, alocação de profissionais e treinamentos.",
    highlights: [
      "Voz é Vida (APAE): aplicativo em Flutter de comunicação alternativa, que dá voz a pessoas com dificuldades motoras, intelectuais e sociais.",
      "Plataforma interna de gestão de RH em Java e Spring Boot.",
      "Projetos internos de capacitação em Java e Spring.",
    ],
    stack: ["Dart", "Flutter", "Java", "Spring Boot"],
  },
];
