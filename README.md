# Yêu Là Cưới Wedding Studio — Landing page

Landing page một trang (VI/EN) cho **Yêu Là Cưới Wedding Studio — Chụp ảnh cưới Mỹ Tho**.
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4. Hiện **không có backend / database** — trang được prerender tĩnh.

## Chạy dự án

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build production
npm run start
npm run lint
npm run typecheck
```

## Cấu trúc thư mục

```
src/
├── app/
│   ├── (site)/            # Website khách hàng (route group, không xuất hiện trên URL)
│   │   └── page.tsx       # Trang chủ
│   ├── layout.tsx         # Root layout: font, metadata, script bật hiệu ứng
│   ├── globals.css        # Design tokens + hệ thống hiệu ứng (reveal, split, wipe, marquee…)
│   ├── favicon.ico, icon.png, apple-icon.png
├── components/
│   ├── brand/             # Logo
│   ├── home/              # Các section của landing page
│   ├── layout/            # Header, footer, nút liên hệ nổi
│   ├── motion/            # MotionRoot (scroll-trigger, parallax), SplitWords
│   ├── i18n/              # Bộ nhớ ngôn ngữ VI/EN (localStorage)
│   └── ui/                # Component dùng chung (Photo…)
├── content/
│   ├── site.ts            # TOÀN BỘ chữ song ngữ + thông tin liên hệ
│   ├── photos.ts          # Album, ảnh chọn cho từng khu vực, điểm lấy nét khi cắt
│   └── photo-files.ts     # Danh sách ảnh + kích thước (sinh tự động)
├── hooks/
└── lib/
public/
├── photos/                # Ảnh web (ylc-XXX.jpg — XXX = số thứ tự ảnh gốc trong thư mục photos/)
└── brand/rings.png        # Logo nhẫn
```

## Hiệu ứng

Không dùng thư viện animation — `MotionRoot` điều phối bằng thuộc tính data:

| Thuộc tính | Tác dụng |
| --- | --- |
| `data-reveal="up|fade|blur|left|right|wipe|wipe-x|arch"` | Hiện khi cuộn tới |
| `data-split` (qua `<SplitWords>`) | Chữ trồi lên từng từ |
| `data-line` | Đường kẻ chạy ngang |
| `data-count="116"` | Đếm số |
| `data-parallax="0.1"` | Trôi theo tốc độ cuộn |
| `data-scrub="exit|pin|view"` | Gán biến CSS `--p` (0→1) theo vị trí cuộn — dùng cho hero, concept ghim ngang |

Hiệu ứng **luôn chạy**, kể cả khi trình duyệt/hệ điều hành bật "giảm chuyển động" (`prefers-reduced-motion`) — theo yêu cầu.
Không có JS thì nội dung vẫn hiện đầy đủ.

## Form "Kiểm tra lịch / Nhận báo giá"

`src/components/home/booking.tsx`: kiểm tra dữ liệu → soạn sẵn tin nhắn → sao chép → mở Zalo `0393333306`
để khách dán & gửi. Không lưu dữ liệu ở server.

## Tích hợp backend sau này

Cả backend dùng Next.js trong cùng dự án:

1. Thêm `src/server/` (chỉ chạy phía server, mỗi file `import "server-only"`):
   `config/` (env validate bằng zod), `db/`, `http/` (ok/fail, AppError), `modules/<domain>/` (schema · repository · service).
2. API: `src/app/api/<tên>/route.ts` — route handler mỏng: parse schema → gọi service → trả JSON.
3. Trang quản trị: route group `src/app/(admin)/admin/` (không ảnh hưởng URL trang khách).
4. Form đặt lịch: trong `onSubmit` của `booking.tsx` gửi thêm `fetch("/api/consultations", …)` trước khi mở Zalo.
   Khóa dịch vụ dùng chung: `SERVICE_KEYS` trong `src/content/site.ts`.

## Cần sale xác nhận

- Bảng giá (hiện để "Liên hệ"), hoa cưới cầm tay bán riêng hay trong gói.
- Điều kiện / quà / thời hạn chương trình bốc thăm may mắn.
- Tên một số concept trên ảnh: "Gallery", "My Dream", "Văn Hoá Việt" lấy từ chữ trên ảnh; "Bạch Hoa" (nền đen),
  "Hoàng hôn sông Tiền" là tên tạm đặt — đổi trong `src/content/site.ts` và `src/content/photos.ts`.
- Lời nhận xét gốc / video cảm nhận của khách (hiện dẫn link sang đánh giá & video trên Fanpage).
- Địa chỉ đầy đủ (phường) của studio số 7 và phim trường số 41 Trần Ngọc Giải.

## Deploy (Vercel)

Import repo → Framework Next.js (tự nhận) → Deploy. Không cần biến môi trường.
