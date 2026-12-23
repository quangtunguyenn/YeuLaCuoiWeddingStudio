import Image from "next/image";
import type { CSSProperties } from "react";
import { photo as getPhoto } from "@/content/photos";
import { cn } from "@/lib/utils";

type Props = {
  id: number;
  alt: string;
  /** Giá trị sizes cho next/image — quan trọng để tải đúng kích thước, ảnh luôn nét. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** "eager": tải ngay (ảnh lớn dưới màn đầu cần sẵn sàng cho hiệu ứng), không preload. */
  loading?: "eager" | "lazy";
  /** Ghi đè điểm lấy nét khi cắt ảnh (mặc định nghiêng lên trên để giữ đầu người). */
  focus?: string;
  style?: CSSProperties;
};

/** Ảnh phủ kín khung cha (cha cần position + kích thước). */
export function Photo({ id, alt, sizes, className, imgClassName, priority, loading, focus, style }: Props) {
  const p = getPhoto(id);
  return (
    <div className={cn("relative overflow-hidden bg-sand", className)} style={style}>
      <Image
        src={p.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : loading}
        quality={75}
        className={cn("img-cover", imgClassName)}
        style={{ objectPosition: focus ?? p.focus }}
      />
    </div>
  );
}
