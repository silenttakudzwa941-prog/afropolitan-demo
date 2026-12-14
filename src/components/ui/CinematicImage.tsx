import Image from "next/image";

type CinematicImageProps = {
  src: string;
  alt: string;
  sizes: string;
  aspect?: "portrait" | "landscape" | "square" | "wide";
  overlay?: boolean;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

const aspectClasses = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/9]",
};

export function CinematicImage({
  src,
  alt,
  sizes,
  aspect = "portrait",
  overlay = false,
  priority = false,
  className = "",
  imageClassName = "",
}: CinematicImageProps) {
  return (
    <div
      className={[
        "image-frame",
        aspectClasses[aspect],
        className,
      ].join(" ")}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        className={`object-cover ${imageClassName}`}
      />

      {overlay && (
        <div
          className="image-overlay"
          aria-hidden="true"
        />
      )}
    </div>
  );
}