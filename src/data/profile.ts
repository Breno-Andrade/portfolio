import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Breno Andrade",
  role: "Engenheiro de Software Full Stack",
  location: "Suzano, SP",
  workMode: "Somente remoto",
  available: true,
  summary:
    "Desenvolvo produtos web de ponta a ponta: do levantamento de requisitos e da modelagem de dados à implementação e ao produto no ar.",
  about: [
    "Tecnólogo em Análise e Desenvolvimento de Sistemas pela Faculdade de Tecnologia de Mogi das Cruzes (Fatec).",
    "Engenheiro de software full stack com 3 anos de experiência. No dia a dia, atuo nas três pontas do produto: comunicação com o usuário para levantamento e entendimento dos requisitos, propostas de melhorias visuais e de fluxos da interface e otimização de consultas para ganhos de performance.",
    "Passei o ano de 2022 no Tiro de Guerra 02-081, onde, ao término do ano, obtive o certificado de honra ao mérito e o diploma de destaque da turma pela disciplina, respeito e êxito na realização dos encargos atribuídos. Experiência essa que reforçou em mim disciplina, pontualidade e respeito aos colegas. Levo isso para o trabalho, junto com comunicação clara e facilidade para me adaptar a novas tecnologias.",
    "Fora do código: jogos de computador, cultura geek, séries, filmes e livros.",
  ],
  email: "breno.andrade1805@gmail.com",
  phone: "+55 11 94889-8598",
  resumeUrl: undefined, // ex.: "/curriculo.pdf" (coloque o arquivo em /public)
  photo: "/foto.jpg",
  socials: [
    { label: "GitHub", href: "https://github.com/Breno-Andrade" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/breno-andrade-dev/" },
  ],
};
