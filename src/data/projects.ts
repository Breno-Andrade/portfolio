import type { Project } from "@/types";

// Ordem de exibição: maior complexidade/diversidade primeiro (o "featured" vai na frente)
export const projects: Project[] = [
  {
    title: "Etapy",
    context: "SaaS em produção · equipe de 2",
    year: "2026",
    status: "Em produção",
    platform: "Web · WhatsApp",
    description:
      "Plataforma white label para negócios de serviço com hora marcada — lava-rápidos, oficinas, barbearias e salões. O cliente agenda pelo WhatsApp ou pelo site; o negócio gerencia agenda, atendimentos e caixa em um painel web. Usado por clientes reais.",
    highlights: [
      "Bot de WhatsApp (Meta Cloud API) que agenda de ponta a ponta, com lembretes e controle de faltas em filas assíncronas.",
      "Multi-tenant com Row-Level Security no PostgreSQL, módulos e planos por cliente e assinatura recorrente via Pix e cartão.",
      "Agenda por horário marcado ou ordem de chegada, área mobile-first para operadores e relatórios de faturamento.",
    ],
    stack: ["Go", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Docker", "GitHub Actions"],
    links: [{ label: "etapy.com.br", href: "https://www.etapy.com.br/" }],
    featured: true,
  },
  {
    title: "Oak Leaf",
    context: "Projeto acadêmico · Lab. de Engenharia de Software",
    year: "2025",
    status: "Concluído",
    platform: "Web",
    description:
      "E-commerce de livros com a jornada completa de compra e pós-venda: catálogo, carrinho integrado ao estoque, cupons, pedidos, trocas, painel administrativo e um assistente de compras com IA.",
    highlights: [
      "Assistente com IA (LLM do ChatGPT via Typebot) que consulta a API de livros do sistema para recomendar e tirar dúvidas sobre os produtos, sem sair do contexto da loja.",
      "Fluxo de trocas e devoluções com aprovação do administrador, além de dashboard de pedidos e trocas.",
      "Testes end-to-end com Cypress cobrindo cadastro, login, compra e troca.",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "Thymeleaf", "PostgreSQL", "OpenAI", "Typebot", "Cypress", "Docker"],
  },
  {
    title: "Speed News",
    context: "App desktop · open source",
    year: "2026",
    status: "Em evolução",
    platform: "Desktop · Linux, Windows, macOS",
    description:
      "Widget de bandeja que reúne notícias de Fórmula 1 de 8 fontes e mostra a programação do fim de semana de corrida no fuso horário do usuário.",
    highlights: [
      "App desktop com Tauri (Rust) e React, e backend em Go rodando como sidecar com SQLite local.",
      "Atualização automática assinada e builds para Linux, Windows e macOS via GitHub Actions.",
      "Testes em todas as camadas: Go (cobertura mínima de 80%), Vitest, Rust e end-to-end.",
    ],
    stack: ["Go", "Rust", "Tauri", "React", "TypeScript", "SQLite", "GitHub Actions"],
    links: [
      { label: "Código", href: "https://github.com/Breno-Andrade/speed-news" },
      { label: "Download", href: "https://github.com/Breno-Andrade/speed-news/releases/latest" },
    ],
  },
  {
    title: "Family Finance",
    context: "TCC · Fatec Mogi das Cruzes",
    year: "2025",
    status: "Concluído",
    platform: "Web",
    description:
      "Gestão financeira familiar: cadastro de contas e despesas divididas entre os membros da família, com limite percentual definido para cada um.",
    highlights: [
      "API REST em Spring Boot com autenticação JWT e convites para entrar na família.",
      "Front-end em React com painéis e gráficos dos gastos da família.",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "React", "Bootstrap"],
    links: [
      { label: "Ver online", href: "https://family-finance-frontend-tan.vercel.app" },
      { label: "Front-end", href: "https://github.com/Family-Finance-TG/family-finance-frontend" },
      { label: "Back-end", href: "https://github.com/Family-Finance-TG/family-finance-backend" },
    ],
  },
];
