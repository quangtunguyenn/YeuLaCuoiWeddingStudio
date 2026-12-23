import Image from "next/image";
import { cn } from "@/lib/utils";

/** Logo: nhẫn cưới vàng (file gốc của studio) + chữ "Yêu Là Cưới". */
export function Logo({ className, light = false, compact = false }: { className?: string; light?: boolean; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image src="/brand/rings.png" alt="" width={44} height={44} priority className="h-9 w-9 shrink-0 md:h-10 md:w-10" />
      {!compact && (
        <span className="flex flex-col whitespace-nowrap leading-none">
          <span
            className={cn("font-display text-[1.35rem] tracking-[0.01em] md:text-[1.5rem]", light ? "text-ivory" : "text-ink")}
            style={{ fontWeight: 400, lineHeight: 1 }}
          >
            Yêu Là Cưới
          </span>
          <span className={cn("mt-1 text-[0.52rem] font-medium uppercase tracking-[0.42em]", light ? "text-gold-light" : "text-gold-deep")}>
            Wedding Studio
          </span>
        </span>
      )}
    </span>
  );
}
