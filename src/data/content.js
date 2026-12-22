/**
 * ============================================================
 *  CẤU HÌNH NỘI DUNG THIỆP CƯỚI
 *  Sửa file này để đổi tên, ngày, địa điểm, lời giới thiệu...
 *  Ảnh: thay URL bên dưới, hoặc bỏ ảnh vào /public/images/
 *       rồi dùng đường dẫn dạng "/images/ten-file.jpg"
 * ============================================================
 */

const img = (id, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${id}/${w}/${h}`;

export const site = {
  title: "Hùng & Trang — Wedding",
  monogram: "H K",
  groomName: "Đinh Hùng",
  brideName: "Kiều Trang",
  coupleDisplay: "Đinh Hùng & Kiều Trang",
  preamble: "Trân trọng báo tin lễ thành hôn",
  dateDisplay: "16 – 17 . 01 . 2027",
  locale: "Ninh Bình",
  /** Thời điểm đếm ngược (ISO). Đổi theo ngày lễ của bạn. */
  countdownTarget: "2027-01-17T10:30:00+07:00",
  musicUrl: "/music/Westlife-MyLove.mp3", // ví dụ: "/music/wedding.mp3" — để trống thì nút nhạc chỉ toggle UI
};

/**
 * Màn phong thư mở đầu. Gửi link cá nhân hoá tên khách bằng ?to=…
 * ví dụ: https://ten-mien.vn/?to=Anh%20Minh%20%26%20ng%C6%B0%E1%BB%9Di%20th%C6%B0%C6%A1ng
 */
export const intro = {
  kicker: "Một lá thư nhỏ · Một ngày thật to",
  cardKicker: "We are getting married",
  cardDate: "17 . 01 . 2027",
  inviteLabel: "Thân mời:",
  defaultGuest: "Bạn và người thương",
  inviteNote: "Đến dự ngày vui của chúng mình.",
  stampLabel: "Love letter",
  button: "Mở lá thư của chúng mình",
  footnote: "Có những niềm vui, chỉ trọn vẹn khi có bạn.",
};

/**
 * Ảnh album trong public/images/album/.
 * "doc" = ảnh dọc 2:3, "ngang" = ảnh ngang 3:2 — giúp Masonry xếp đúng ngay cả khi ảnh chưa tải xong.
 */
const albumFiles = [
  ["QUY06319.jpg", "doc"],
  ["QUY06419.jpg", "doc"],
  ["QUY06436.jpg", "doc"],
  ["QUY06630.jpg", "doc"],
  ["QUY06635.jpg", "doc"],
  ["QUY06765.jpg", "doc"],
  ["QUY06805.jpg", "doc"],
  ["QUY06971.jpg", "doc"],
  ["QUY07007.jpg", "doc"],
  ["QUY07095.jpg", "doc"],
  ["QUY07226.jpg", "doc"],
  ["QUY07290.jpg", "doc"],
  ["QUY07368.jpg", "doc"],
  ["QUY07392.jpg", "doc"],
  ["QUY07522.jpg", "doc"],
  ["QUY07613.jpg", "doc"],
  ["QUY07739.jpg", "doc"],
  ["QUY07819.jpg", "doc"],
  ["QUY07868.jpg", "doc"],
  ["QUY07945.jpg", "doc"],
  ["QUY08019.jpg", "doc"],
];

export const images = {
  /** Hero carousel (ảnh mở đầu) */
  hero: [
    "/images/QUY06517.jpg",
    "/images/QUY07312.jpg",
    "/images/QUY07646.jpg",
    "/images/QUY07875.jpg",
  ],
  groom: "/images/QUY07001.jpg",
  bride: "/images/QUY06313.jpg",
  story: [
    "/images/story/gapgo.jpg",
    "/images/story/ngaythang.jpg",
    "/images/story/cauhon.jpg",
    "/images/story/chungnha.jpg",
  ],
  footer: img("footer-couple", 1200, 700),
  /** Album — category: candle | hydrangea | minimal | classic */
  album: albumFiles.map(([file, orientation], i) => {
    const cats = ["hydrangea", "candle", "minimal", "classic"];
    const landscape = orientation === "ngang";
    return {
      id: i + 1,
      src: `/images/album/${file}`,
      width: landscape ? 3 : 2,
      height: landscape ? 2 : 3,
      category: cats[i % cats.length],
      alt: `Ảnh cưới ${i + 1}`,
    };
  }),
};

export const family = {
  groom: {
    title: "Nhà Trai",
    father: "Ông Đinh Văn Hiên",
    mother: "Bà Đinh Thị Thắm",
    location: "Hoa Lư - Ninh Bình",
  },
  bride: {
    title: "Nhà Gái",
    father: "Ông Lê Xuân Năng",
    mother: "Bà Nguyễn Thị Loan",
    location: "Bình Sơn - Ninh Bình",
  },
};

export const coupleBios = {
  groom: {
    role: "Chú rể",
    name: "Đinh Hùng",
    bio: "Chàng trai Ninh Bình điềm đạm, chân thành và luôn dành trọn sự ấm áp cho gia đình. Với Đinh Hùng, hạnh phúc giản dị là được cùng người thương đi qua từng mùa bình yên phía trước.",
  },
  bride: {
    role: "Cô dâu",
    name: "Kiều Trang",
    bio: "Cô gái dịu dàng đến từ Ninh Bình, mang nét ấm áp trong nụ cười và sự tinh tế trong từng khoảnh khắc nhỏ. Kiều Trang tin rằng mọi chuyến đi đều trở nên trọn vẹn hơn khi có người đồng hành đúng nhịp.",
  },
};

export const story = {
  heading: "Chuyện Tình Yêu",
  subtitle:
    "Những cột mốc giản dị đã đưa hai trái tim đến cùng một mái nhà",
  items: [
    {
      label: "Khởi đầu",
      title: "Lần đầu gặp gỡ",
      body: "Từ một lần gặp gỡ tình cờ nhưng đầy duyên nợ, hai con người ở hai vùng đất khác nhau đã dần tìm thấy sự đồng điệu trong từng câu chuyện nhỏ mỗi ngày.",
      heart: false,
    },
    {
      label: "Đồng hành",
      title: "Những tháng ngày bên nhau",
      body: "Không cần những lời hứa hoa mỹ, tình yêu cứ thế lớn lên từ sự lắng nghe, thấu hiểu và những buổi chiều bình yên cùng nhau bước qua bao chặng đường.",
      heart: false,
    },
    {
      label: "Lời hẹn ước",
      title: "Khoảnh khắc cầu hôn",
      body: "Giữa không gian ấm áp và ánh mắt tràn đầy tin yêu, cái gật đầu hạnh phúc đã biến tình yêu của đôi mình thành một lời hẹn ước gắn bó dài lâu.",
      heart: false,
    },
    {
      label: "Tháng 01, 2027",
      title: "Về chung một nhà",
      body: "Sau hành trình yêu thương và chờ đợi, ngày 16 – 17 tháng 01 năm 2027 chính thức mở ra chương mới rạng rỡ của Đinh Hùng & Kiều Trang bên sự chúc phúc của hai gia đình.",
      heart: true,
    },
  ],
};

export const albumFilters = [
  { id: "all", label: "Tất cả" },
  { id: "candle", label: "Ánh nến & Lụa" },
  { id: "hydrangea", label: "Vòm hoa Cẩm tú" },
  { id: "minimal", label: "Tối giản Tinh khôi" },
  { id: "classic", label: "Đại sảnh Cổ điển" },
];

export const events = {
  heading: "Sự Kiện Cưới",
  subtitle:
    "Sự hiện diện của bạn là niềm vinh hạnh lớn cho gia đình chúng tôi",
  /**
   * Lịch "Save the Date": ngày âm lịch, năm Can Chi, ngày trái tim và
   * dòng ghi chú bên dưới đều tự tính từ `list` (theo ngày trong `time`
   * và tên ngắn `short`). Chỉ cần đổi year/month.
   */
  calendar: {
    year: 2027,
    month: 1, // 1–12
  },
  /** Nút chọn bên; mỗi sự kiện trong `list` thuộc một `group`. Nút đầu tiên được chọn sẵn. */
  groups: [
    { id: "bride", label: "Bạn cô dâu" },
    { id: "groom", label: "Bạn chú rể" },
  ],
  list: [
    {
      id: "com-than-mat-gai",
      group: "bride",
      side: "Nhà Gái · Bình Sơn - Ninh Bình",
      title: "Bữa Cơm Thân Mật — Nhà Gái",
      short: "Cơm Thân Mật Nhà Gái",
      time: "16:00 · Thứ Bảy, 16/01/2027",
      lunar: "(Tức ngày 09 tháng 12 năm Bính Ngọ)",
      address: "Tư gia Nhà gái — Thôn Hai Nhất (Đô Hai cũ) - Xã Bình Sơn - Tỉnh Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/7now7Qne6RdP4c6BA",
    },
    {
      id: "vu-quy",
      group: "bride",
      side: "Nhà Gái · Bình Sơn - Ninh Bình",
      title: "Lễ Vu Quy",
      short: "Lễ Vu Quy",
      time: "07:30 · Thứ Bảy, 17/01/2027",
      lunar: "(Tức ngày 10 tháng 12 năm Bính Ngọ)",
      address: "Tư gia Nhà gái — Thôn Hai Nhất (Đô Hai cũ) - Xã Bình Sơn - Tỉnh Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/7now7Qne6RdP4c6BA",
    },
    {
      id: "com-than-mat-trai",
      group: "groom",
      side: "Nhà Trai · Hoa Lư - Ninh Bình",
      title: "Bữa Cơm Thân Mật — Nhà Trai",
      short: "Cơm Thân Mật Nhà Trai",
      time: "16:00 · Thứ Bảy, 16/01/2027",
      lunar: "(Tức ngày 09 tháng 12 năm Bính Ngọ)",
      address: "Tư gia Nhà trai — Số 47 đường Nam Thành - Phường Hoa Lư - Tỉnh Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/cBS4Qa5JtzF8SJRL7",
    },
    {
      id: "thanh-hon",
      group: "groom",
      side: "Nhà Trai · Hoa Lư - Ninh Bình",
      title: "Lễ Thành Hôn",
      short: "Lễ Thành Hôn",
      time: "10:30 · Chủ Nhật, 17/01/2027",
      lunar: "(Tức ngày 10 tháng 12 năm Bính Ngọ)",
      address: "Tư gia Nhà trai — Số 47 đường Nam Thành - Phường Hoa Lư - Tỉnh Ninh Bình",
      mapUrl: "https://maps.app.goo.gl/cBS4Qa5JtzF8SJRL7",
    },
  ],
};

/**
 * `qr`: ảnh mã QR chuyển khoản (đặt trong public/images/qr/). Có thể thay bằng
 * ảnh QR xuất từ app ngân hàng (png/jpg). Hai file hiện tại tạo từ VietQR:
 * https://img.vietqr.io/image/<MÃ NH>-<SỐ TK>-qr_only.svg?accountName=...&addInfo=...
 */
export const giftBoxes = [
  {
    label: "Mừng cưới đến Chú Rể",
    bank: "MSB",
    accountName: "DINH VAN HUNG",
    accountNumber: "03101016586551",
    qr: "/images/qr/qr-chu-re.svg",
  },
  {
    label: "Mừng cưới đến Cô Dâu",
    bank: "Vietcombank",
    accountName: "LE THI KIEU TRANG",
    accountNumber: "1852444391",
    qr: "/images/qr/qr-co-dau.svg",
  },
];

export const guestbook = {
  heading: "Sổ Lưu Bút & Tham Dự",
  subtitle:
    "Một lời chúc hay một lời hẹn góp mặt đều làm ngày vui thêm trọn vẹn",
  wishChips: [
    "Chúc hai bạn trăm năm hạnh phúc, luôn yêu thương và đồng hành cùng nhau!",
    "Chúc mừng ngày trọng đại của Hùng & Trang! Chúc gia đình nhỏ luôn rộn rã tiếng cười.",
    "Thuận vợ thuận chồng, mãi ngọt ngào như thuở ban đầu nhé hai bạn!",
    "Chúc cô dâu chú rể sớm đón tin vui, vạn sự an lành!",
    "Thật hạnh phúc khi được chứng kiến chặng đường mới của Hùng & Trang!",
  ],
  seedWishes: [

  ],
};

export const footer = {
  quote:
    "“Cảm ơn bạn đã chung vui và lưu lại những kỷ niệm đẹp cùng chúng mình”",
};
