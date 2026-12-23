import { useId } from "react";
import { CONTACT, type Dict } from "@/content/site";

/** Hình squircle gốc của logo Zalo — dùng chung cho cả 4 nút để đồng bộ. */
const SQUIRCLE =
  "M22.782 0.166016H27.199C33.2653 0.166016 36.8103 1.05701 39.9572 2.74421C43.1041 4.4314 45.5875 6.89585 47.2557 10.0428C48.9429 13.1897 49.8339 16.7347 49.8339 22.801V27.1991C49.8339 33.2654 48.9429 36.8104 47.2557 39.9573C45.5685 43.1042 43.1041 45.5877 39.9572 47.2559C36.8103 48.9431 33.2653 49.8341 27.199 49.8341H22.8009C16.7346 49.8341 13.1896 48.9431 10.0427 47.2559C6.89583 45.5687 4.41243 43.1042 2.7442 39.9573C1.057 36.8104 0.166016 33.2654 0.166016 27.1991V22.801C0.166016 16.7347 1.057 13.1897 2.7442 10.0428C4.43139 6.89585 6.89583 4.41245 10.0427 2.74421C13.1707 1.05701 16.7346 0.166016 22.782 0.166016Z";

type Kind = "zalo" | "phone" | "messenger" | "facebook";

/** Icon mạng xã hội cùng bộ: nền vàng gold (màu logo nhẫn), hình trắng ngà — nổi rõ trên cả nền sáng lẫn nền tối. */
export function SocialIcon({ kind, className = "h-full w-full" }: { kind: Kind; className?: string }) {
  // id gradient riêng cho từng icon: icon xuất hiện ở nhiều nơi (nút nổi, menu, liên hệ) — trùng id thì
  // trình duyệt lấy gradient ở chỗ đang ẩn/chưa dựng → mất nền vàng.
  const gid = `ylc-gold-${kind}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="0 0 50 50" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dcc28c" />
          <stop offset="0.55" stopColor="#b99555" />
          <stop offset="1" stopColor="#8c6c32" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gid})`} fillRule="evenodd" clipRule="evenodd" d={SQUIRCLE} />
      {kind === "zalo" && (
        <>
          <path fill="#000" fillRule="evenodd" clipRule="evenodd" opacity=".18" d="M49.8336 26.4736V27.1994C49.8336 33.2657 48.9427 36.8107 47.2555 39.9576C45.5683 43.1045 43.1038 45.5879 39.9569 47.2562C36.81 48.9434 33.265 49.8344 27.1987 49.8344H22.8007C17.8369 49.8344 14.5612 49.2378 11.8104 48.0966L7.27539 43.4267L49.8336 26.4736Z" />
          <path fill="var(--ivory)" fillRule="evenodd" clipRule="evenodd" d="M7.779 43.5892C10.1019 43.846 13.0061 43.1836 15.0682 42.1825C24.0225 47.1318 38.0197 46.8954 46.4923 41.4732C46.8209 40.9803 47.1279 40.4677 47.4128 39.9363C49.1062 36.7779 50.0004 33.22 50.0004 27.1316V22.7175C50.0004 16.629 49.1062 13.0711 47.4128 9.91273C45.7385 6.75436 43.2461 4.28093 40.0877 2.58758C36.9293 0.894239 33.3714 0 27.283 0H22.8499C17.6644 0 14.2982 0.652754 11.4699 1.89893C11.3153 2.03737 11.1636 2.17818 11.0151 2.32135C2.71734 10.3203 2.08658 27.6593 9.12279 37.0782C9.13064 37.0921 9.13933 37.1061 9.14889 37.1203C10.2334 38.7185 9.18694 41.5154 7.55068 43.1516C7.28431 43.399 7.37944 43.5512 7.779 43.5892Z" />
          <path fill="var(--gold-deep)" d="M20.5632 17H10.8382V19.0853H17.5869L10.9329 27.3317C10.7244 27.635 10.5728 27.9194 10.5728 28.5639V29.0947H19.748C20.203 29.0947 20.5822 28.7156 20.5822 28.2606V27.1421H13.4922L19.748 19.2938C19.8428 19.1801 20.0134 18.9716 20.0893 18.8768L20.1272 18.8199C20.4874 18.2891 20.5632 17.8341 20.5632 17.2844V17ZM32.9416 29.0947H34.3255V17H32.2402V28.3933C32.2402 28.7725 32.5435 29.0947 32.9416 29.0947ZM25.814 19.6924C23.1979 19.6924 21.0747 21.8156 21.0747 24.4317 21.0747 27.0478 23.1979 29.171 25.814 29.171 28.4301 29.171 30.5533 27.0478 30.5533 24.4317 30.5723 21.8156 28.4491 19.6924 25.814 19.6924ZM25.814 27.2184C24.2785 27.2184 23.0273 25.9672 23.0273 24.4317 23.0273 22.8962 24.2785 21.645 25.814 21.645 27.3495 21.645 28.6007 22.8962 28.6007 24.4317 28.6007 25.9672 27.3685 27.2184 25.814 27.2184ZM40.4867 19.6162C37.8516 19.6162 35.7095 21.7584 35.7095 24.3934 35.7095 27.0285 37.8516 29.1707 40.4867 29.1707 43.1217 29.1707 45.2639 27.0285 45.2639 24.3934 45.2639 21.7584 43.1217 19.6162 40.4867 19.6162ZM40.4867 27.2181C38.9322 27.2181 37.681 25.9669 37.681 24.4124 37.681 22.8579 38.9322 21.6067 40.4867 21.6067 42.0412 21.6067 43.2924 22.8579 43.2924 24.4124 43.2924 25.9669 42.0412 27.2181 40.4867 27.2181Z" />
          <path fill="var(--gold-deep)" d="M29.4562 29.0944H30.5747V19.957H28.6221V28.2793C28.6221 28.7153 29.0012 29.0944 29.4562 29.0944Z" />
        </>
      )}
      {kind === "phone" && (
        <path
          transform="translate(13 13)"
          fill="var(--ivory)"
          d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z"
        />
      )}
      {kind === "messenger" && (
        <path
          transform="translate(12 12) scale(1.083)"
          fill="var(--ivory)"
          d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.98-.87a.8.8 0 0 1 .53-.04c.91.25 1.88.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z"
        />
      )}
      {kind === "facebook" && (
        <path
          transform="translate(13 12.5) scale(1)"
          fill="var(--ivory)"
          d="M13.5 24v-9.3h3.1l.47-3.6H13.5V8.8c0-1.04.29-1.75 1.79-1.75h1.9V3.84A25.6 25.6 0 0 0 14.4 3.7c-2.75 0-4.63 1.68-4.63 4.76v2.65H6.66v3.6h3.11V24h3.73Z"
        />
      )}
    </svg>
  );
}

/** 4 nút liên hệ nổi góc dưới phải trên mọi trang: Zalo, gọi điện, Messenger, Facebook. */
export function FloatingActions({ t }: { t: Dict }) {
  const items: { kind: Kind; href: string; label: string; ext: boolean }[] = [
    { kind: "zalo", href: CONTACT.zaloHref, label: t.float.zalo, ext: true },
    { kind: "phone", href: CONTACT.phoneHref, label: `${t.float.call} · ${CONTACT.phoneDisplay}`, ext: false },
    { kind: "messenger", href: CONTACT.messengerHref, label: t.float.messenger, ext: true },
    { kind: "facebook", href: CONTACT.facebookHref, label: t.float.facebook, ext: true },
  ];
  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:right-5 md:bottom-8 md:right-7">
      {items.map((it, i) => (
        <a
          key={it.kind}
          href={it.href}
          aria-label={it.label}
          {...(it.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group relative block h-10 w-10 drop-shadow-[0_10px_16px_rgba(30,28,26,0.32)] transition-transform duration-300 hover:-translate-y-1 animate-[fab-in_0.7s_var(--ease-out)_both] sm:h-11 sm:w-11 md:h-12 md:w-12"
          style={{ animationDelay: `${1400 + i * 90}ms` }}
        >
          {it.kind === "phone" && (
            <span className="mobile-still absolute inset-0 rounded-[30%] bg-gold/45 animate-ping [animation-duration:2.4s]" aria-hidden="true" />
          )}
          <SocialIcon kind={it.kind} className="relative h-full w-full" />
          <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-2 whitespace-nowrap bg-ink px-3 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-ivory opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            {it.label}
          </span>
        </a>
      ))}
    </div>
  );
}
