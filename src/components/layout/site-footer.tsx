import { CONTACT, type Dict } from "@/content/site";
import { Logo } from "@/components/brand/logo";

export function SiteFooter({ t, year }: { t: Dict; year: number }) {
  const f = t.footer;
  const explore = [
    ["about", t.nav.about],
    ["concepts", t.nav.concepts],
    ["albums", t.nav.albums],
    ["wardrobe", t.nav.wardrobe],
    ["booking", t.nav.book],
  ] as const;
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-16 text-ivory md:pb-10 md:pt-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Logo light />
            <p className="mt-5 max-w-xs text-sm text-ivory/60">{CONTACT.locations[0].address}<br />{CONTACT.locations[1].address}</p>
            <a href={CONTACT.phoneHref} className="h-display tabular mt-4 inline-block text-2xl text-gold-light">{CONTACT.phoneDisplay}</a>
          </div>
          <FooterCol title={f.explore} links={explore.map(([id, label]) => ({ href: `#${id}`, label }))} />
          <FooterCol title={f.services} links={t.services.items.slice(0, 5).map((s) => ({ href: "#services", label: s.name }))} />
          <FooterCol
            className="col-span-2 md:col-span-3"
            title={f.follow}
            links={[
              { href: CONTACT.facebookHref, label: "Facebook", ext: true },
              { href: CONTACT.messengerHref, label: "Messenger", ext: true },
              { href: CONTACT.zaloHref, label: "Zalo", ext: true },
              { href: CONTACT.mapsHref, label: "Google Maps", ext: true },
            ]}
          />
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="tabular">{year}</span> Yêu Là Cưới Wedding Studio. {f.rights}
          </p>
          <a href="#top" className="link-u italic text-ivory/70">{f.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className = "md:col-span-2" }: { title: string; links: { href: string; label: string; ext?: boolean }[]; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[0.7rem] uppercase tracking-[0.25em] text-gold-light">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm text-ivory/75">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="link-u hover:text-ivory" {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
