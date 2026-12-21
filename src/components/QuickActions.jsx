import { IconCalendarCheck, IconFeather, IconGift } from "./Icons";

export default function QuickActions({ onOpenGift }) {
  return (
    <section className="quick-actions" aria-label="Thao tác nhanh cho khách mời">
      <div className="quick-grid container" style={{ paddingInline: 0, maxWidth: "var(--container)" }}>
        <a className="quick-item" href="#guestbook">
          <IconFeather />
          <strong>Gửi lời chúc</strong>
          <span>Gửi gắm vài lời chúc phúc ngọt ngào</span>
        </a>
        <a
          className="quick-item"
          href="#guestbook"
          onClick={() => {
            setTimeout(() => document.getElementById("tab-rsvp")?.click(), 50);
          }}
        >
          <IconCalendarCheck />
          <strong>Xác nhận tham dự</strong>
          <span>Báo tin tham dự cùng chúng mình</span>
        </a>
        <button type="button" className="quick-item" onClick={onOpenGift}>
          <IconGift size={20} />
          <strong>Mừng cưới</strong>
          <span>Trao gửi yêu thương từ phương xa</span>
        </button>
      </div>
    </section>
  );
}
