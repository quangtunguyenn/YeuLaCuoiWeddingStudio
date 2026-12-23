import Image from "next/image";

/** Màn mở đầu: nhẫn cưới + tên studio, rồi hai cánh rèm tách sang hai bên (html[data-ready]). */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="curtain curtain-l" />
      <div className="curtain curtain-r" />
      <div className="preloader-inner">
        <Image src="/brand/rings.png" alt="" width={96} height={96} loading="eager" className="preloader-mark h-20 w-20" />
        <p className="h-display mt-5 text-[2.6rem] text-ink">Yêu Là Cưới</p>
        <span className="preloader-bar mt-4 block h-px w-32 bg-gold" />
        <p className="mt-3 text-[0.6rem] uppercase tracking-[0.45em] text-gold-deep">Wedding Studio · Mỹ Tho</p>
      </div>
    </div>
  );
}
