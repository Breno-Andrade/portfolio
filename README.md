# Portfólio

Site profissional pessoal: experiências, projetos, skills e formação.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

## Rodando localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Estrutura

```
src/
├── app/                 # layout, página inicial e estilos globais
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Hero, Sobre, Experiência, Projetos, Skills, Formação, Contato
│   └── ui/              # componentes reutilizáveis (Section, Tag)
├── data/                # conteúdo do site (editar aqui)
├── lib/                 # utilitários (formatação de datas)
└── types/               # tipos do conteúdo
```

## Editando o conteúdo

Todo o conteúdo fica em `src/data/` — não é preciso mexer nos componentes:

| Arquivo          | Conteúdo                                   |
| ---------------- | ------------------------------------------ |
| `profile.ts`     | nome, cargo, resumo, sobre, e-mail, redes  |
| `experience.ts`  | experiências profissionais (recente → antiga) |
| `projects.ts`    | projetos (`featured: true` aparece primeiro) |
| `skills.ts`      | skills agrupadas por categoria             |
| `education.ts`   | formação acadêmica e certificações         |

Datas usam o formato `"AAAA-MM"` (ou `"AAAA"`). Sem `end` = "Atual".
Para disponibilizar o currículo, coloque o PDF em `public/` e defina `resumeUrl` em `profile.ts`.
