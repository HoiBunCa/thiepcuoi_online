# Thiệp cưới online (React)

Bản frontend tĩnh, không cần backend — clone theo phong cách [wedding.huydao.org](https://wedding.huydao.org/).

## Chạy local

```bash
npm install
npm run dev
```

## Đổi nội dung & ảnh

Tất cả text, ngày, tài khoản ngân hàng, URL ảnh nằm trong:

**`src/data/content.js`**

### Thay ảnh

1. Bỏ file vào `public/images/` (ví dụ `public/images/hero-1.jpg`)
2. Trong `content.js`, đổi URL:

```js
hero: [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  // ...
],
groom: "/images/groom.jpg",
bride: "/images/bride.jpg",
```

Hiện đang dùng ảnh test từ `picsum.photos`.

### Nhạc nền

Bỏ file vào `public/music/wedding.mp3` rồi set:

```js
musicUrl: "/music/wedding.mp3",
```

### Form lời chúc / RSVP

- Có `VITE_API_URL` (mặc định `/api` khi `npm run dev`, xem `.env.development`): gửi về backend Django.
- Không đặt `VITE_API_URL`: lưu trên trình duyệt (`localStorage`) như bản demo.

## Backend (Django + Supabase Postgres)

Thư mục `backend/` — API CRUD cho lời chúc & xác nhận tham dự, quản lý qua Django admin.

Database: đặt `DATABASE_URL` (connection string **Session pooler** của Supabase, mục Project → Connect)
trong file `backend/.env` (dòng `DATABASE_URL=...`, file đã gitignore). Không đặt thì dùng SQLite `backend/db.sqlite3`.
Sau mỗi `migrate`, backend tự bật Row Level Security cho các bảng trong schema `public`
để Supabase Data API (anon key) không đọc/ghi được dữ liệu; Django vẫn truy cập bình thường.

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
echo 'DATABASE_URL=<connection string>' > .env   # Supabase (bỏ qua để dùng SQLite)
.venv/bin/python manage.py migrate
.venv/bin/python manage.py createsuperuser   # tạo tài khoản admin
.venv/bin/python manage.py runserver          # http://127.0.0.1:8000
```

Chạy song song với `npm run dev` — Vite proxy `/api` sang `127.0.0.1:8000`.

- Admin: http://127.0.0.1:8000/admin/ (ẩn/hiện, sửa, xoá lời chúc; xem/lọc/tìm xác nhận tham dự)
- API:

| Endpoint | Khách | Admin (`is_staff`) |
| --- | --- | --- |
| `GET /api/wishes/` | Xem lời chúc đang hiển thị | Thêm `?include_hidden=1` để xem cả lời chúc ẩn |
| `POST /api/wishes/` | Gửi lời chúc | ✓ |
| `GET/PUT/PATCH/DELETE /api/wishes/<id>/` | — | ✓ |
| `POST /api/rsvps/` | Gửi xác nhận | ✓ |
| `GET/PUT/PATCH/DELETE /api/rsvps/`, `/api/rsvps/<id>/` | — | ✓ |
| `GET /api/invitations/<mã>/` | Trả về `{code, display_name}` của mã mời (không có endpoint liệt kê) | — |

### Mã mời riêng cho từng khách

Tạo trong admin → **Mã mời**: nhập tên khách, lời mời trên thiệp (ví dụ "Cô Lan và gia đình"), mã (để trống sẽ tự sinh 6 ký tự).
Link thiệp tự tạo dạng `<SITE_URL>/?code=<mã>`; mở link này, phong bì hiện lời mời thay cho `intro.defaultGuest`.
Không có `?code=` hoặc mã sai thì giữ `defaultGuest` (vẫn hỗ trợ `?to=<tên>` ghi thẳng trên link).

Khách bị giới hạn 30 lần gửi/giờ. Chạy test: `.venv/bin/python manage.py test guestbook`.

Khi thêm/đổi `id` sự kiện trong `src/data/content.js`, cập nhật `EVENT_LABELS` trong `backend/guestbook/models.py`.

### Deploy (2 project Vercel cùng 1 repo GitHub — push là tự deploy cả hai)

**1. Backend — project Vercel thứ hai**

- Vercel → Add New → Project → chọn repo `thiepcuoi_online` → **Root Directory: `backend`**
  (Vercel tự nhận Django qua `manage.py`, tự chạy `collectstatic`; function chạy ở Tokyo `hnd1` cạnh Supabase — xem `backend/vercel.json`).
- Environment Variables:

| Biến | Giá trị |
| --- | --- |
| `DATABASE_URL` | Supabase → Connect → **Transaction pooler** (cổng `6543`) |
| `DJANGO_SECRET_KEY` | chuỗi ngẫu nhiên dài |
| `CORS_ALLOWED_ORIGINS` | domain frontend, ví dụ `https://thiepcuoi.vercel.app` |
| `SITE_URL` | (tuỳ chọn) domain trang thiệp để tạo link mời; mặc định lấy domain đầu tiên của `CORS_ALLOWED_ORIGINS` |
| `CORS_ALLOWED_ORIGIN_REGEXES` | (tuỳ chọn, cho preview frontend) `^https://<tên-project-frontend>-.*\.vercel\.app$` |

  Trên Vercel, `DEBUG` tự tắt và domain `*.vercel.app` của chính deployment được tự thêm vào `ALLOWED_HOSTS`.
  Có custom domain thì thêm `DJANGO_ALLOWED_HOSTS` và `CSRF_TRUSTED_ORIGINS`.
- Deploy xong, kiểm tra `https://<domain-backend>/api/wishes/` trả về `[]` và vào `/admin/` đăng nhập.

**2. Frontend — project Vercel hiện tại**

- Environment Variables: `VITE_API_URL=https://<domain-backend>/api` (Production + Preview), rồi **Redeploy**
  (biến được gắn lúc build). Không đặt thì lời chúc/RSVP chỉ lưu trên trình duyệt khách.

**Migration:** Vercel không chạy `migrate`. Khi đổi model, chạy trên máy với `backend/.env` trỏ tới Supabase:
`.venv/bin/python manage.py migrate`. Tạo tài khoản admin cũng vậy: `.venv/bin/python manage.py createsuperuser`.

Chuyển dữ liệu đang có trong SQLite local lên Supabase (khi `backend/.env` chưa có `DATABASE_URL`):

```bash
.venv/bin/python manage.py dumpdata guestbook -o guestbook-data.json
DATABASE_URL="<connection string Supabase>" .venv/bin/python manage.py migrate
DATABASE_URL="<connection string Supabase>" .venv/bin/python manage.py loaddata guestbook-data.json
```

## Build

```bash
npm run build
npm run preview
```

Deploy thư mục `dist/` lên Netlify / Vercel / GitHub Pages.
