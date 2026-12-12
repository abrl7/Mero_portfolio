import Image from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * Shows a real photo when `src` is set, otherwise a styled placeholder.
 * The parent sets the size; Photo fills it.
 */
export default function Photo({
  src,
  alt = "",
  label,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  zoom = false,
  position, // CSS object-position, e.g. "50% 80%" keeps the lower part of a photo in view when cropped
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          style={position ? { objectPosition: position } : undefined}
          className={`object-cover ${zoom ? "transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]" : ""}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt || label || "Photo placeholder"}
          className={`ph absolute inset-0 grid place-items-center ${zoom ? "transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]" : ""}`}
        >
          <div className="flex flex-col items-center gap-2 px-4 text-center text-muted">
            <ImageIcon size={22} strokeWidth={1.5} />
            {label && <span className="font-mono text-[0.68rem] uppercase tracking-widest">{label}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
