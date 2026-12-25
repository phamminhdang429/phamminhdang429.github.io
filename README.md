# Portfolio — Phạm Minh Đăng

Website giới thiệu bản thân, dự án và thông tin liên hệ. Viết bằng **HTML, CSS và JavaScript thuần**, không framework, không bước build.

- **Link:** https://phamminhdang429.github.io/
- **Mã QR:** [`assets/qr/qr.png`](assets/qr/qr.png) (và bản vector `assets/qr/qr.svg`)
- **Ngôn ngữ:** Tiếng Việt / English (nút VI–EN trên thanh điều hướng)
- **Giao diện:** tối / sáng (nút mặt trời / mặt trăng), tự lưu lựa chọn vào `localStorage`

## Chạy thử trên máy

Không cần cài đặt gì. Chỉ cần một static server bất kỳ:

```bash
npm run serve
# hoặc: python3 -m http.server 8080
```

Mở http://localhost:8080/. (Mở trực tiếp `index.html` bằng `file://` cũng chạy được, nhưng nên dùng server để clipboard và đường dẫn hoạt động đúng.)

## Cấu trúc

| File | Vai trò |
| --- | --- |
| `index.html` | Khung trang, meta SEO/Open Graph, JSON-LD, favicon, manifest |
| `content.js` | **Toàn bộ nội dung** song ngữ — sửa file này khi cập nhật portfolio |
| `app.js` | Render giao diện, đổi ngôn ngữ / giao diện, lọc dự án, menu di động, sao chép email |
| `styles.css` | Hệ thống thiết kế, dark/light theme, responsive, reduced-motion |
| `assets/img/` | Avatar, ảnh dự án, favicon, icon PWA, ảnh OG 1200×630 |
| `assets/fonts/` | Font self-hosted (Space Grotesk, Manrope, Newsreader) kèm giấy phép SIL OFL |
| `assets/qr/` | Mã QR trỏ về website |
| `scripts/generate-qr.sh` | Tạo lại QR khi đổi tên miền |
| `site.webmanifest`, `robots.txt`, `sitemap.xml`, `404.html`, `.nojekyll` | Các file phụ trợ cho GitHub Pages / SEO / PWA |

## Cập nhật nội dung

Mở `content.js`. Mọi câu chữ đều có dạng `{ vi: "...", en: "..." }` (riêng tên riêng / tên công nghệ / email là chuỗi thuần).

- `site` — tên, handle, email, GitHub, mạng xã hội (`socials`: Facebook, Instagram, Threads — sửa `url` hoặc thêm mục mới), đường dẫn ảnh, URL, file QR.
- `ui` — nhãn giao diện (menu, bộ lọc, thông báo sao chép, tiêu đề tab…).
- `hero`, `about`, `projects`, `contact`, `footer` — phần chữ của từng khu vực.
- `items` — danh sách dự án. Mỗi dự án có các trường:
  - `id`, `status` (`"ongoing"` hoặc `"completed"`), `year`, `featured` (`true` → thẻ lớn, `false` → thẻ gọn)
  - `kicker`, `title`, `subtitle`, `description`, `highlights[]`
  - `stack[]`, `stats[]` (3 mục), `links[]` (`icon`: `github` / `download` / `external`, `primary`: nút chính)
  - `image` (nên 16:10, ví dụ 1600×1043), `imageAlt`, `previewUrl`, `previewTag`, `sticker` (tuỳ chọn)

Bộ lọc và số đếm dự án tự tính từ `items`; không cần sửa `app.js`.

> Hiện phần liên hệ có sẵn **email**, **GitHub**, **Facebook**, **Instagram**, **Threads** và **mã QR**. Muốn thêm mạng xã hội khác (YouTube, Zalo…), thêm biểu tượng vào `ICONS` trong `app.js` rồi thêm một mục vào `site.socials` trong `content.js`.

## Đổi tên miền & tạo lại mã QR

1. Sửa `site.url`, `site.displayUrl`, `site.qrAlt` trong `content.js`; đồng thời sửa `canonical`, `og:url`, `og:image`, `twitter:image` trong `index.html` (và `sitemap.xml`, `robots.txt` nếu đổi domain).
2. Tạo lại QR:

   ```bash
   npm run qr
   # hoặc với URL khác: bash scripts/generate-qr.sh https://ten-mien-cua-ban/
   ```

3. Kiểm tra lại QR bằng điện thoại trước khi in.

## Cập nhật ảnh chia sẻ (Open Graph)

`assets/img/og-image.jpg` là ảnh 1200×630 dùng khi gửi link qua Facebook, Zalo, Messenger, X… Khi đổi tiêu đề hoặc ảnh đại diện, nên chụp / thiết kế lại ảnh này. Ảnh xem trước của dự án "Website cá nhân" nằm ở `assets/img/portfolio-preview.webp` (1600×1043).

## Triển khai lên GitHub Pages

Repo phải có tên **`phamminhdang429.github.io`** (repo user site) và để ở nhánh `main`, thư mục gốc `/`.

```bash
git init -b main
git add .
git commit -m "Portfolio: initial release"
gh repo create phamminhdang429/phamminhdang429.github.io --public --source=. --push
gh api --method POST repos/phamminhdang429/phamminhdang429.github.io/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

Sau 1–2 phút, website sẽ có tại https://phamminhdang429.github.io/. Có thể bật/tắt trong **Settings → Pages → Build and deployment → Deploy from a branch → main / (root)**.

Không cần GitHub Actions hay bước build nào.

## Nguồn dữ liệu & ghi chú

- Tên, handle, email, avatar và dự án **VoxLens** lấy từ hồ sơ GitHub công khai `phamminhdang429` và repo `vox-lens` (release mới nhất `v1.1.0`, APK Android, giấy phép MIT).
- Ảnh VoxLens là ảnh chụp giao diện thật của ứng dụng (API OCR được mô phỏng khi chụp).
- Facebook, Instagram, Threads lấy từ tài khoản đã đăng nhập/xác minh của chủ portfolio: Facebook `dang.pham.869766`, Instagram `mdawgn_`, Threads `phamminhdang429`.
- Font: Space Grotesk, Manrope, Newsreader — giấy phép SIL Open Font License 1.1 (xem `assets/fonts/LICENSE-*.txt`).
- Không có cookie, analytics hay theo dõi người dùng. Toàn bộ xử lý diễn ra trong trình duyệt.
