import Image from "next/image";

/**
 * Project cover image with a graceful fallback for projects that have no
 * screenshot yet: the slot is filled with the system's own texture rather than
 * an empty grey box, so a missing asset never reads as a broken card.
 */
export default function ProjectCover({
  cover,
  title,
  tags = [],
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px",
  className = "aspect-video",
}) {
  if (cover) {
    return (
      <div className={`relative overflow-hidden bg-surface-2 ${className}`}>
        <Image
          src={cover}
          alt={title}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-surface-2 ${className}`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <span className="font-mono text-3xl font-bold text-accent-text">
          &lt;/&gt;
        </span>
        <span className="hud max-w-[16rem] truncate">{tags[0] || title}</span>
      </div>
    </div>
  );
}
