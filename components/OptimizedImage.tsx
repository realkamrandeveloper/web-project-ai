import Image from "next/image";

type OptimizedImageProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export default function OptimizedImage({ src, alt, priority = false, className }: OptimizedImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      priority={priority}
      className={className ?? "object-cover"}
    />
  );
}