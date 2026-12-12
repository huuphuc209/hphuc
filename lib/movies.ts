import kho from "@/data/phim";
import { toMovie, type Movie } from "./movies-core";

/* phim mới thêm đứng trước, còn lại xếp theo tên */
export const MOVIES: Movie[] = kho
  .map(([id, p]) => toMovie(id, p))
  .sort((a, b) => b.added.localeCompare(a.added) || a.title.localeCompare(b.title, "vi", { numeric: true }));

export const PER = 8; /* số phim mỗi trang */

export const findMovie = (id: string) => MOVIES.find((m) => m.id === id);
export * from "./movies-core";
