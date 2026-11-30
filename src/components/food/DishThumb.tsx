import { Soup } from "lucide-react";
import { IllustratedImage, hasPhoto } from "@/components/ui/IllustratedImage";
import { cn } from "@/lib/utils/cn";

/**
 * A dish's picture, or an honest "no photo yet" tile.
 *
 * Over half the dishes have no reviewed photo. They used to fall back to one of two stand-ins,
 * both worse than nothing: a big emoji (and the emoji was often the wrong food — bánh tráng
 * nướng wore a pizza) or `IllustratedImage`'s landscape gradient, a sunset and hills where a bowl
 * should be, which read as a broken image. The tile is quiet on purpose: the name under it is
 * the content, the tile just keeps the grid even.
 */
export function DishThumb({
  id,
  alt,
  ratio = "4/3",
  className,
  imgClassName,
  iconSize = 28,
  aiLabel = true,
  emptyRatio = ratio,
}: {
  id: string;
  alt: string;
  ratio?: "16/9" | "4/3" | "1/1";
  /** A hero can afford less height when there is no picture to show. */
  emptyRatio?: "16/9" | "4/3" | "1/1";
  className?: string;
  imgClassName?: string;
  iconSize?: number;
  /** Off only for a hero whose `HeroCredit` draws the AI label in the credit's slot. */
  aiLabel?: boolean;
}) {
  const seed = `dish-${id}`;
  if (hasPhoto(seed)) {
    return (
      <IllustratedImage
        seed={seed}
        alt={alt}
        ratio={ratio}
        rounded={false}
        // A hero draws its credit itself (`HeroCredit`), clear of its title; a tile has no room.
        credit={false}
        aiLabel={aiLabel}
        className={cn(className, imgClassName)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("grid place-items-center bg-surface-2 text-faint", className)}
      style={{ aspectRatio: emptyRatio.replace("/", " / ") }}
    >
      <Soup size={iconSize} strokeWidth={1.4} aria-hidden />
    </div>
  );
}
