/* npm run kho                      → cập nhật danh sách phim
   npm run them -- "Tên A" "Tên B"  → tạo file cho phim mới rồi cập nhật danh sách */
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../data/phim/", import.meta.url));

const slug = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const d = new Date();
const today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-");

for (const ten of process.argv.slice(2)) {
  const id = slug(ten);
  const file = dir + id + ".ts";
  if (!id || existsSync(file)) {
    console.log(`Bỏ qua "${ten}" (tên trống hoặc đã có)`);
    continue;
  }
  writeFileSync(file, `import { phim } from "@/lib/movies-core";

export default phim({
  ten: ${JSON.stringify(ten)},
  tenGoc: [],
  nam: ${d.getFullYear()},
  quocGia: "Nhật Bản",
  theLoai: "Anime",
  poster: "",
  ngayThem: "${today}",
  tap: \`
\`,
});
`);
  console.log(`Đã tạo data/phim/${id}.ts`);
}

const ids = readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts").map((f) => f.slice(0, -3)).sort();

writeFileSync(dir + "index.ts", `/* FILE TỰ TẠO bởi scripts/kho.mjs — đừng sửa tay */
${ids.map((id, i) => `import p${i} from "./${id}";`).join("\n")}
import type { PhimInput } from "@/lib/movies-core";

const kho: [string, PhimInput][] = [
${ids.map((id, i) => `  ["${id}", p${i}],`).join("\n")}
];

export default kho;
`);
console.log(`Kho có ${ids.length} phim`);
