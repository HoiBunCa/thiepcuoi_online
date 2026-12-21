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

Lưu trên trình duyệt (`localStorage`) — phù hợp demo. Khi cần lưu thật, nối API sau.

## Build

```bash
npm run build
npm run preview
```

Deploy thư mục `dist/` lên Netlify / Vercel / GitHub Pages.
