import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import { Be_Vietnam_Pro, Great_Vibes } from "next/font/google";
import { DICTS } from "@/content/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  display: "swap",
});

const hand = Great_Vibes({
  variable: "--font-hand",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
  preload: false, // chữ viết tay chỉ để trang trí: không tranh băng thông với ảnh/chữ chính
});

const t = DICTS.vi.meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://yeulacuoiwedding.com"),
  title: t.title,
  description: t.description,
  openGraph: {
    title: t.title,
    description: t.description,
    images: [{ url: "/photos/ylc-173.jpg", width: 2048, height: 1365, alt: "Yêu Là Cưới Wedding Studio" }],
    locale: "vi_VN",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Chỉ tải trước font tiêu đề kiểu thường (màn đầu); bản nghiêng tải khi cần.
  for (const f of ["serif-normal-latin", "serif-normal-vietnamese"]) {
    preload(`/fonts/${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${body.variable} ${hand.variable} antialiased`}
    >
      <head>
        {/* Bật hệ thống hiệu ứng trước lần vẽ đầu tiên; màn mở đầu ~1s rồi kéo rèm. Không có JS thì nội dung vẫn hiện đầy đủ. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('js');var t0=Date.now();function go(){setTimeout(function(){d.setAttribute('data-ready','')},Math.max(0,1050-(Date.now()-t0)))}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();setTimeout(function(){d.setAttribute('data-ready','')},1500)})(document.documentElement)",
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
