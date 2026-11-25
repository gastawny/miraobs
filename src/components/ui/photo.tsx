import Image from "next/image";
import type { ImageAsset } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface PhotoProps {
  image: ImageAsset;
  /** Largura renderizada por breakpoint (atributo `sizes` do `<img>`). */
  sizes: string;
  /** Forma, tamanho e proporção do quadro via utilitários. */
  className?: string;
  /** Classes extras do `<img>` (ex.: zoom no hover do card). */
  imgClassName?: string;
  /** Só para a imagem LCP (hero). */
  preload?: boolean;
}

/**
 * Foto otimizada (`next/image`) preenchendo um quadro com `object-cover`. O
 * quadro define forma e proporção; `image.focus` escolhe o ponto do recorte.
 * Enquanto carrega, o fundo lilás ocupa o espaço.
 */
export function Photo({
  image,
  sizes,
  className,
  imgClassName,
  preload,
}: PhotoProps) {
  return (
    <div className={cn("relative overflow-hidden bg-mira-hatch", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-cover", imgClassName)}
        style={image.focus ? { objectPosition: image.focus } : undefined}
      />
    </div>
  );
}
