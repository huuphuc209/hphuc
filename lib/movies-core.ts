export type Server = { name: string; url: string };
export type Episode = { name: string; servers: Server[] };

export type Movie = {
  id: string;
  title: string;
  orig: string[];
  year: number;
  country: string;
  genres: string[];
  poster: string;
  note: string;
  added: string;
  eps: Episode[];
};

/* Nội dung một file trong data/phim/. Tên file chính là mã phim trên địa chỉ web. */
export type PhimInput = {
  ten: string;
  tenGoc?: string[];
  nam: number;
  quocGia: string;
  theLoai: string; // "Anime/Comedy/Drama"
  poster?: string;
  ghiChu?: string;
  ngayThem?: string; // "2026-12-12" — phim mới thêm đứng đầu danh sách
  soTap?: number; // chỉ cần khi muốn hiện cả những tập chưa có link
  tap?: string; // mỗi dòng một tập, xem README
};

/* một dòng = một tập:  [Tên tập ::] link [| link khác]   (mỗi link có thể viết "Tên server=link") */
function parseEps(text: string, total = 0): Episode[] {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const n = Math.max(lines.length, total, 1);
  return Array.from({ length: n }, (_, i) => {
    const line = lines[i] || "";
    const cut = line.indexOf("::");
    const label = cut < 0 ? "" : line.slice(0, cut).trim();
    const servers = (cut < 0 ? line : line.slice(cut + 2))
      .split("|")
      .map((s) => s.trim())
      .filter((s) => s && s !== "-")
      .map((s, k) => {
        const named = /^(?!https?:)([^=]+)=\s*(.+)$/.exec(s);
        return { name: named ? named[1].trim() : "Server " + (k + 1), url: named ? named[2] : s };
      });
    return { name: label || (n === 1 ? "Full" : "Tập " + (i + 1)), servers };
  });
}

export const toMovie = (id: string, p: PhimInput): Movie => ({
  id,
  title: p.ten,
  orig: p.tenGoc || [],
  year: p.nam,
  country: p.quocGia,
  genres: p.theLoai.split("/").map((s) => s.trim()).filter(Boolean),
  poster: p.poster || "",
  note: p.ghiChu || "",
  added: p.ngayThem || "",
  eps: parseEps(p.tap || "", p.soTap),
});

/* giúp trình soạn code gợi ý tên các trường */
export const phim = (p: PhimInput) => p;

export const PER = 8; /* số phim mỗi trang */

/* Địa chỉ xem phim: phim 1 tập → /phim/<mã>/xem-phim ; phim nhiều tập → /phim/<mã>/tap-N */
export const epSeg = (m: Movie, i: number) => (m.eps.length < 2 ? "xem-phim" : `tap-${i + 1}`);
export const epHref = (m: Movie, i: number) => `/phim/${m.id}/${epSeg(m, i)}`;
export const epIndex = (m: Movie, seg: string) => {
  if (m.eps.length < 2) return seg === "xem-phim" ? 0 : -1;
  const mt = /^tap-(\d+)$/.exec(seg);
  return mt ? +mt[1] - 1 : -1;
};

/* Phân loại tự động: Phim lẻ / Phim bộ / Anime lẻ / Anime bộ */
const isAnimeTag = (s: string) => s.toLowerCase() === "anime";
export const isAnime = (m: Movie) => m.genres.some(isAnimeTag);
export const loai = (m: Movie) =>
  (isAnime(m) ? "Anime" : "Phim") + (m.eps.length < 2 ? " lẻ" : " bộ");
export const tl = (m: Movie) => m.genres.filter((x) => !isAnimeTag(x));
export const loaiText = (m: Movie) => [loai(m), ...tl(m)].join(", ");
