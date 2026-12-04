import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  /** Describes the photo you should supply, e.g. "Founder portrait, warm natural light" */
  label: string;
  alt: string;
  /** Path in /public, e.g. "/images/founder.jpg". Leave empty to show the placeholder. */
  src?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function ImagePlaceholder({
  label,
  alt,
  src,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
}: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-forest/5", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-forest/25 p-4 text-center"
        >
          <ImageIcon className="h-6 w-6 text-forest/40" aria-hidden />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest/55">
            Photo placeholder
          </span>
          <span className="max-w-56 text-sm text-forest/75">{label}</span>
        </div>
      )}
    </div>
  );
}