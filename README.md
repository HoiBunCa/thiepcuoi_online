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
trong `backend/.env` — xem `backend/.env.example`. Không đặt thì dùng SQLite `backend/db.sqlite3`.
Sau mỗi `migrate`, backend tự bật Row Level Security cho các bảng trong schema `public`
để Supabase Data API (anon key) không đọc/ghi được dữ liệu; Django vẫn truy cập bình thường.

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
cp .env.example .env                          # điền DATABASE_URL của Supabase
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

Khách bị giới hạn 30 lần gửi/giờ. Chạy test: `.venv/bin/python manage.py test guestbook`.

Khi thêm/đổi `id` sự kiện trong `src/data/content.js`, cập nhật `EVENT_LABELS` trong `backend/guestbook/models.py`.

### Deploy

**Frontend — Vercel** (tự build khi push GitHub; thư mục `backend/` bị bỏ qua nhờ `.vercelignore`):

- Project Settings → Environment Variables: `VITE_API_URL=https://<domain-backend>/api`
  (chọn cả Production và Preview). Biến này được gắn lúc build — đổi xong phải Redeploy.
- Không đặt biến này thì trang vẫn chạy nhưng lời chúc/RSVP chỉ lưu trên trình duyệt khách.

**Backend — PythonAnywhere** (cần tài khoản trả phí: tài khoản miễn phí chặn kết nối ra ngoài tới Postgres của Supabase).

Cài đặt lần đầu:

1. Bash console:
   ```bash
   git clone https://github.com/HoiBunCa/thiepcuoi_online.git
   cd thiepcuoi_online/backend
   python3.10 -m venv .venv
   .venv/bin/pip install -r requirements.txt
   cp .env.example .env    # điền DATABASE_URL và các biến production (bỏ dấu # đầu dòng)
   .venv/bin/python manage.py migrate
   .venv/bin/python manage.py collectstatic --noinput
   .venv/bin/python manage.py createsuperuser
   ```
2. Tab **Web** → Add a new web app → **Manual configuration** → **Python 3.10**.
   - Virtualenv: `/home/<username>/thiepcuoi_online/backend/.venv`
   - Source code: `/home/<username>/thiepcuoi_online/backend`
   - Mở "WSGI configuration file", thay toàn bộ bằng nội dung `backend/pythonanywhere_wsgi.example.py` rồi điền giá trị thật.
   - Bấm **Reload**. Admin: `https://<username>.pythonanywhere.com/admin/`.
3. Trên Vercel đặt `VITE_API_URL=https://<username>.pythonanywhere.com/api` rồi Redeploy.

Mỗi lần push code backend mới: mở Bash console và chạy

```bash
bash ~/thiepcuoi_online/backend/deploy_pythonanywhere.sh
```

(pull code, cài thư viện, migrate, collectstatic và reload web app). File `backend/.env` trên server không bị ghi đè khi pull.

Chuyển dữ liệu đang có trong SQLite local lên Supabase (chạy trên máy, trước khi tạo `.env`):

```bash
.venv/bin/python manage.py dumpdata guestbook -o guestbook-data.json
DATABASE_URL="<connection string Supabase>" .venv/bin/python manage.py migrate
DATABASE_URL="<connection string Supabase>" .venv/bin/python manage.py loaddata guestbook-data.json
```

Tài khoản miễn phí: vào tab Web bấm "Run until 3 months from today" trước khi hết hạn để web app không bị tắt.

## Build

```bash
npm run build
npm run preview
```

Deploy thư mục `dist/` lên Netlify / Vercel / GitHub Pages.
