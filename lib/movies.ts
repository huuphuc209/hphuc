import kho from "@/data/phim";
import { toMovie, type Movie } from "./movies-core";

/* phim mới thêm đứng trước, còn lại xếp theo tên */
export const MOVIES: Movie[] = kho
  .map(([id, p]) => toMovie(id, p))
  .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title, "vi", { numeric: true }));

export const findMovie = (id: string) => MOVIES.find((m) => m.id === id);
/* bản gọn cho trang danh sách: bỏ tên tập và link để trình duyệt tải nhẹ hơn */
export const CARDS: Movie[] = MOVIES.map((m) => ({ ...m, eps: m.eps.map(() => ({ name: "", servers: [] })) }));

export * from "./movies-core";
