# Kho Phim — Next.js + Tailwind v4 + shadcn/ui + Animate UI

## Chạy thử
```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Bật animation Animate UI cho toàn bộ component shadcn
`components/ui/` là component kiểu shadcn/ui (Tabs, Sheet, Button, Input, Badge, Accordion).
Accordion đã dùng sẵn primitive của Animate UI. Muốn animate luôn Tabs và Sheet, chạy 1 lệnh:

```bash
npx @animate-ui/cli@latest animate all
```
Lệnh này đổi `import ... from "radix-ui"` thành primitive của Animate UI. Không chạy cũng không sao, web vẫn chạy bình thường.

Thêm component khác: `npx shadcn@latest add <tên>` (ví dụ `sonner`, `tooltip`).

## Thêm phim
Mỗi phim là một file trong `data/phim/`, tên file theo tên phim (cũng là địa chỉ `/phim/<tên-file>`).

```bash
npm run them -- "Tên phim 1" "Tên phim 2"
```

Mở file vừa tạo, điền thông tin và dán link vào `tap`, mỗi dòng một tập:

```
https://link-tap-1
Vietsub=https://link-a | Thuyết minh=https://link-b
Tập đặc biệt :: https://link-tap-3
-
```

- `|` ngăn các server, `::` đặt tên tập, `-` là tập chưa có link.
- Phim có `ngayThem` mới hơn đứng trước.
- Chép, xoá hoặc đổi tên file bằng tay thì chạy `npm run kho` (`npm run dev` và `npm run build` tự chạy).
