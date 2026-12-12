/* FILE TỰ TẠO bởi scripts/kho.mjs — đừng sửa tay */
import p0 from "./dua-con-cua-thoi-tiet";
import p1 from "./hoi-chung-tuoi-thanh-xuan-co-be-deo-cap-sach";
import p2 from "./hoi-chung-tuoi-thanh-xuan-em-gai-xuat-hanh";
import p3 from "./hoi-chung-tuoi-thanh-xuan-movie";
import p4 from "./hoi-chung-tuoi-thanh-xuan-phan-1";
import p5 from "./hoi-chung-tuoi-thanh-xuan-phan-2";
import p6 from "./tap-lam-nguoi-xau-phan-1";
import type { PhimInput } from "@/lib/movies-core";

const kho: [string, PhimInput][] = [
  ["dua-con-cua-thoi-tiet", p0],
  ["hoi-chung-tuoi-thanh-xuan-co-be-deo-cap-sach", p1],
  ["hoi-chung-tuoi-thanh-xuan-em-gai-xuat-hanh", p2],
  ["hoi-chung-tuoi-thanh-xuan-movie", p3],
  ["hoi-chung-tuoi-thanh-xuan-phan-1", p4],
  ["hoi-chung-tuoi-thanh-xuan-phan-2", p5],
  ["tap-lam-nguoi-xau-phan-1", p6],
];

export default kho;
