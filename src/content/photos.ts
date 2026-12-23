import { PHOTO_FILES } from "./photo-files";
import type { AlbumCategory } from "./site";

export type Photo = {
  id: number;
  src: string;
  width: number;
  height: number;
  /** object-position khi phải cắt ảnh — mặc định nghiêng lên trên để giữ trọn đầu người. */
  focus: string;
};

/** Điểm lấy nét riêng cho vài ảnh khi cắt (mặc định "50% 22%"). */
const FOCUS: Record<number, string> = {
  173: "55% 30%",
  171: "50% 30%",
  189: "50% 55%",
  139: "50% 30%",
  99: "45% 40%",
  85: "50% 50%",
  121: "50% 50%",
  215: "50% 40%",
};

/** Lấy ảnh trong public/photos theo id (số thứ tự ảnh gốc). */
export function photo(id: number): Photo {
  const entry = PHOTO_FILES[id];
  if (!entry) throw new Error(`Không có ảnh #${id} trong public/photos`);
  const [file, width, height] = entry;
  return { id, src: `/photos/${file}`, width, height, focus: FOCUS[id] ?? "50% 22%" };
}

export type Album = {
  key: string;
  category: Exclude<AlbumCategory, "all">;
  title: { vi: string; en: string };
  sub: { vi: string; en: string };
  cover: number;
  ids: number[];
};

export const ALBUMS: Album[] = [
  {
    key: "gallery",
    category: "studio",
    title: { vi: "Gallery", en: "Gallery" },
    sub: { vi: "Phông xám tối giản", en: "Minimal grey" },
    cover: 112,
    ids: [112, 100, 101, 102, 103, 104, 105, 106, 107, 108, 111, 113, 114, 122, 123, 124],
  },
  {
    key: "my-dream",
    category: "set",
    title: { vi: "My Dream", en: "My Dream" },
    sub: { vi: "Rèm trắng & sắc xanh", en: "White drapes & greenery" },
    cover: 182,
    ids: [182, 173, 171, 144, 155, 162, 167, 168, 169, 172, 174, 178, 179, 180, 181, 183, 185, 186, 187, 188],
  },
  {
    key: "retro-my-tho",
    category: "outdoor",
    title: { vi: "Retro Chợ Mỹ Tho", en: "Retro My Tho Market" },
    sub: { vi: "Phố cũ, chợ & sạp cam", en: "Old market streets" },
    cover: 139,
    ids: [139, 0, 1, 27, 52, 57, 69, 74, 77, 82, 86, 88, 89, 94, 97, 164, 166],
  },
  {
    key: "van-hoa-viet",
    category: "aodai",
    title: { vi: "Văn Hoá Việt", en: "Vietnamese Heritage" },
    sub: { vi: "Áo dài gấm & nón lá", en: "Brocade áo dài & nón lá" },
    cover: 35,
    ids: [35, 120, 6, 31, 58, 62, 93, 96, 92],
  },
  {
    key: "kim-truc-tuan-linh",
    category: "reportage",
    title: { vi: "Kim Trúc & Tuấn Linh", en: "Kim Trúc & Tuấn Linh" },
    sub: { vi: "Lễ vu quy · 20.09.2026", en: "Vu quy · 20.09.2026" },
    cover: 32,
    ids: [
      32, 4, 9, 11, 30, 37, 41, 45, 46, 49, 63, 67, 78, 81, 90, 17, 22, 23, 10, 5, 12, 8, 13, 14, 15, 19, 21, 26, 28, 29,
      33, 34, 38, 39, 40, 42, 43, 47, 48, 53, 54, 55, 56, 59, 70, 73, 75, 79, 98, 99, 20, 18, 115, 16, 25, 36, 68, 71,
    ],
  },
  {
    key: "bach-hoa",
    category: "studio",
    title: { vi: "Bạch Hoa", en: "Bạch Hoa" },
    sub: { vi: "Nền đen & thảm hoa trắng", en: "Black & white blooms" },
    cover: 213,
    ids: [213, 190, 193, 204, 212, 214, 221, 228],
  },
  {
    key: "thanh-ngan-minh-thuan",
    category: "reportage",
    title: { vi: "Thanh Ngân & Minh Thuận", en: "Thanh Ngân & Minh Thuận" },
    sub: { vi: "Lễ tân hôn · 26.04.2026", en: "Wedding · 26.04.2026" },
    cover: 197,
    ids: [197, 192, 219, 194, 195, 200, 218, 198, 191, 211, 217, 196, 199, 206, 201, 225, 226, 227, 220, 208, 203, 210, 222, 205, 202, 224],
  },
  {
    key: "song-tien",
    category: "outdoor",
    title: { vi: "Hoàng hôn sông Tiền", en: "Tien River Sunset" },
    sub: { vi: "Sân thượng ven sông · hậu trường", en: "Riverside rooftop · BTS" },
    cover: 189,
    ids: [189, 215, 121, 85],
  },
  {
    key: "vu-quy-voan-do",
    category: "reportage",
    title: { vi: "Vu quy khăn voan đỏ", en: "The red-veil vu quy" },
    sub: { vi: "Phóng sự ngày cưới", en: "Wedding-day story" },
    cover: 141,
    ids: [
      141, 146, 128, 143, 126, 127, 133, 140, 175, 177, 157, 152, 154, 159, 158, 142, 116, 117, 118, 119, 132, 134, 135, 136,
      145, 149, 150, 170, 176, 161, 129,
    ],
  },
];

/** Ảnh dùng ở các khu vực cố định của trang chủ. */
export const PICKS = {
  heroBg: 173,
  heroBgMobile: 182,
  heroCenter: 112,
  heroLeft: 139,
  heroRight: 120,
  about: [41, 158, 168],
  concepts: [101, 185, 35, 139, 213, 189],
  /** ảnh phụ chồng lên khung chính của từng concept */
  conceptsAlt: [104, 172, 62, 74, 212, 215],
  services: [123, 93, 141, 32, 61, 197],
  details: [71, 158, 191, 229, 87, 227, 201, 225, 203, 220, 159, 92],
  /** đồ vật minh hoạ thành phẩm: album (2 trang), ảnh cổng, ảnh bàn, file trên điện thoại */
  deliverables: { album: [102, 103], gate: 123, table: 181, phone: 179 },
  wardrobe: [60, 61, 64, 36, 83, 137],
  why: [155, 0, 68, 191],
  storiesBg: 171,
  stories: [32, 197, 146],
  booking: [96, 89, 106, 215],
} as const;
