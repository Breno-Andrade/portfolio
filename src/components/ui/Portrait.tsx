"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
// import estático: URL com hash (cache "immutable") e miniatura borrada gerada no build
import photo from "../../../public/foto.jpg";

/**
 * Retrato do hero com carregamento progressivo: mostra a miniatura borrada
 * com um brilho de skeleton por cima e, quando a foto chega, o brilho some.
 * Para trocar a foto, substitua public/foto.jpg — o resto é automático.
 */
export function Portrait({ alt }: { alt: string }) {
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
        src={photo}
        alt={alt}
        fill
        preload
        placeholder="blur"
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
