import Image from "next/image";

export function CmsImage({ src, alt = "", width = 800, height = 600, className, priority = false,style }) {
  if (!src) return null;
  if (src.startsWith("/")) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority={priority}
        style={style}
      />
    );
  }
  return <img src={src} alt={alt} width={width} height={height} className={className} />;
}
