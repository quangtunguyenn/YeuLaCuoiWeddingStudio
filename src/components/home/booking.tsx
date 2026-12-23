"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { CONTACT, SERVICE_KEYS, type Dict, type ServiceKey } from "@/content/site";
import { PICKS } from "@/content/photos";
import { Photo } from "@/components/ui/photo";
import { SplitWords } from "@/components/motion/split-words";
import { cn } from "@/lib/utils";

type Status = "idle" | "done";

function todayISO() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const fmtDate = (iso: string) => iso.split("-").reverse().join("/");

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

/**
 * Form "Kiểm tra lịch / Nhận báo giá" — gửi về Zalo của studio:
 * soạn sẵn nội dung → sao chép → mở khung chat Zalo để khách dán & gửi.
 * (Landing page tĩnh, không có backend. Khi tích hợp backend, gửi thêm dữ liệu tới API tại đây.)
 */
export function Booking({ t }: { t: Dict }) {
  const b = t.booking;
  const [services, setServices] = useState<ServiceKey[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const toggle = (k: ServiceKey) => setServices((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const date = String(f.get("date") || "");
    const note = String(f.get("note") || "").trim();
    if (name.length < 2 || !phone || !date) return setError(b.errRequired);
    if (!/^\+?[0-9 .-]{8,16}$/.test(phone)) return setError(b.errPhone);
    if (!services.length) return setError(b.errService);
    setError("");

    const text = [
      b.msgHead,
      `• ${b.name}: ${name}`,
      `• ${b.phone}: ${phone}`,
      `• ${b.date}: ${fmtDate(date)}`,
      `• ${b.services}: ${services.map((k) => t.serviceNames[k]).join(", ")}`,
      note ? `• ${b.note.replace(/ \(.*\)/, "")}: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    // mở Zalo ngay trong thao tác bấm (tránh bị chặn popup), rồi sao chép nội dung
    window.open(CONTACT.zaloHref, "_blank", "noopener");
    void copyText(text);
    setMessage(text);
    setStatus("done");
  };

  const pol = PICKS.booking;
  return (
    <section id="booking" className="section relative overflow-hidden bg-cream">
      {/* Polaroid bay quanh form (desktop) */}
      <FloatPhoto id={pol[0]} className="left-[3%] top-[10%] w-[15vw] -rotate-[10deg]" speed="0.12" />
      <FloatPhoto id={pol[1]} className="bottom-[8%] left-[7%] w-[13vw] rotate-[6deg]" speed="-0.08" />
      <FloatPhoto id={pol[2]} className="right-[4%] top-[8%] w-[13vw] rotate-[8deg]" speed="-0.1" />
      <FloatPhoto id={pol[3]} className="bottom-[10%] right-[6%] w-[15vw] -rotate-[7deg]" speed="0.1" />

      <div className="container-x relative">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="eyebrow" data-reveal="fade">{b.eyebrow}</p>
          <h2 className="h-display mt-4 text-[clamp(2.4rem,5vw,4.6rem)]">
            <SplitWords text={b.title} />
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ink-soft" data-reveal="up">{b.lead}</p>
        </div>

        <div className="mx-auto mt-10 max-w-[640px] bg-ivory p-6 shadow-[0_40px_80px_-40px_rgba(30,28,26,.45)] sm:p-10" data-reveal="up" style={{ "--d": "120ms" } as CSSProperties}>
          {status === "done" ? (
            <div className="text-center" role="status">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-gold-light">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </div>
              <h3 className="h-display mt-5 text-3xl">{b.okTitle}</h3>
              <p className="mx-auto mt-3 max-w-sm text-sm text-ink-soft">{b.okText}</p>
              <pre className="mt-6 whitespace-pre-wrap rounded-[4px] border border-line bg-white p-4 text-left font-sans text-[0.8rem] leading-relaxed text-ink">{message}</pre>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={CONTACT.zaloHref} target="_blank" rel="noopener noreferrer" className="btn btn-dark">{b.openZalo}</a>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-line text-ink">{b.again}</button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label={b.name} name="name" placeholder={b.namePh} autoComplete="name" />
                <Field label={b.phone} name="phone" type="tel" inputMode="tel" placeholder={b.phonePh} autoComplete="tel" />
              </div>
              <Field label={b.date} name="date" type="date" onFocus={(e) => (e.currentTarget.min = todayISO())} />
              <fieldset>
                <legend className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-soft">{b.services}</legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_KEYS.map((k) => {
                    const on = services.includes(k);
                    return (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(k)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-[0.8rem] transition-all duration-300",
                          on ? "border-ink bg-ink text-ivory" : "border-line bg-white hover:border-ink",
                        )}
                      >
                        {on && <span className="mr-1.5 text-gold-light">✓</span>}
                        {t.serviceNames[k]}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <label className="grid gap-2">
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-soft">{b.note}</span>
                <textarea name="note" rows={3} placeholder={b.notePh} className="resize-none border-b border-line bg-transparent py-2 outline-none transition-colors placeholder:text-ink/30 focus:border-ink" />
              </label>
              {error && (
                <p className="text-sm text-wine" role="alert">{error}</p>
              )}
              <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:justify-between">
                <button type="submit" data-magnetic="" className="btn btn-dark w-full sm:w-auto">
                  <ZaloMini /> {b.submit}
                </button>
                <a href={CONTACT.phoneHref} className="text-sm text-ink-soft">
                  {b.or}: <span className="tabular font-medium text-ink">{CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-2">
      <span className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-soft">{label}</span>
      <input
        {...props}
        required
        className="h-11 w-full appearance-none rounded-none border-b border-line bg-transparent text-base outline-none transition-colors placeholder:text-ink/30 focus:border-ink"
      />
    </label>
  );
}

function FloatPhoto({ id, className, speed }: { id: number; className: string; speed: string }) {
  return (
    <div className={cn("pointer-events-none absolute hidden xl:block", className)} aria-hidden="true">
      <div data-parallax={speed}>
        <div className="polaroid !pb-4" data-reveal="blur">
          <Photo id={id} alt="" sizes="15vw" className="aspect-[4/5]" />
        </div>
      </div>
    </div>
  );
}

function ZaloMini() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.3 4.9 3.4 6.5-.1 1-.6 2.3-1.6 3.1 0 0 2.9.1 5-1.6 1 .3 2.1.4 3.2.4 5.5 0 10-3.9 10-8.7S17.5 3 12 3Z" />
    </svg>
  );
}
