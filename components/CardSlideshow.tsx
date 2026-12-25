"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { SiteImage } from "@/content/site";
import { cx } from "@/lib/format";

/**
 * Fotos que van pasando solas, de a una (tarjetas de los modelos).
 * Con "reducir movimiento" activado queda fija en la primera.
 */
export function CardSlideshow({
  images,
  sizes,
  className,
  // Un poco más rápido que antes (4,5 s), a pedido de Martín.
  interval = 3500,
}: {
  images: SiteImage[];
  sizes: string;
  className?: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => window.clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className={cx("chamfer-lg relative overflow-hidden bg-pizarra", className)}>
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={i === 0 ? image.alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          fill
          sizes={sizes}
          loading={i === 0 ? undefined : "lazy"}
          className={cx(
            "object-cover transition-opacity duration-[1600ms] ease-in-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
          style={{ objectPosition: image.focus }}
        />
      ))}
    </div>
  );
}
