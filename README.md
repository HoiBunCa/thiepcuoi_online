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

## Backend (Django + SQLite)

Thư mục `backend/` — API CRUD cho lời chúc & xác nhận tham dự, quản lý qua Django admin.

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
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

Biến môi trường cho backend: `DJANGO_DEBUG=0`, `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS=api.example.com`,
`CORS_ALLOWED_ORIGINS=https://thiep.example.com`, (tuỳ chọn) `DJANGO_DB_PATH`.
Build frontend với `VITE_API_URL=https://api.example.com/api npm run build`.

## Build

```bash
npm run build
npm run preview
```

Deploy thư mục `dist/` lên Netlify / Vercel / GitHub Pages.
