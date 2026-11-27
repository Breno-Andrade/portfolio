import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // CSS (Tailwind, pequeno) embutido no <head>: elimina a requisição de CSS
    // que bloqueia a renderização. Ideal para visitantes de primeira viagem.
    inlineCss: true,
  },
  images: {
    // AVIF (~20% menor) para navegadores que suportam; WebP como alternativa
    formats: ["image/avif", "image/webp"],
    // imagens otimizadas ficam 31 dias em cache antes de revalidar
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
