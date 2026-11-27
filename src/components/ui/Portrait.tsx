"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photoBlurDataURL } from "@/data/photo-blur";

/**
 * Retrato do hero com carregamento progressivo: mostra a miniatura borrada
 * com um brilho de skeleton por cima e, quando a foto chega, o brilho some.
 *
 * Se trocar a foto em /public, gere de novo a miniatura (src/data/photo-blur.ts):
 *   node -e "require('sharp')('public/foto.jpg').resize(9,12,{fit:'cover',position:'top'})
 *     .jpeg({quality:60}).toBuffer().then(b=>console.log('data:image/jpeg;base64,'+b.toString('base64')))"
 */
export function Portrait({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // se a foto já veio do cache antes da hidratação, o onLoad não dispara
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <>
      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        preload
        placeholder="blur"
        blurDataURL={photoBlurDataURL}
        sizes="(min-width: 768px) 384px, 90vw"
        onLoad={() => setLoaded(true)}
        className="object-cover object-top contrast-[1.05] saturate-[0.85]"
      />
      <div
        aria-hidden="true"
        className={`skeleton-overlay pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
    </>
  );
}
