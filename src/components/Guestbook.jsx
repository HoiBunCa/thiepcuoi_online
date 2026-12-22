import { useEffect, useState } from "react";
import { events, guestbook } from "../data/content";
import GiftCta from "./GiftCta";
import { DividerSprig } from "./Icons";

const WISH_KEY = "wedding-wishes";
const RSVP_KEY = "wedding-rsvps";

function loadWishes() {
  try {
    const raw = localStorage.getItem(WISH_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return guestbook.seedWishes;
}

export default function Guestbook({ onOpenGift }) {
  const [tab, setTab] = useState("wish");
  const [wishes, setWishes] = useState(loadWishes);
  const [wishForm, setWishForm] = useState({
    name: "",
    side: "Nhà Trai",
    message: "",
  });
  const [wishOk, setWishOk] = useState("");
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    phone: "",
    attending: "yes",
    eventIds: events.list.map((e) => e.id),
    note: "",
  });
  const [rsvpOk, setRsvpOk] = useState("");

  useEffect(() => {
    localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
  }, [wishes]);

  function toggleEvent(id) {
    setRsvpForm((f) => ({
      ...f,
      eventIds: f.eventIds.includes(id)
        ? f.eventIds.filter((x) => x !== id)
        : [...f.eventIds, id],
    }));
  }

  function submitWish(e) {
    e.preventDefault();
    if (!wishForm.name.trim() || !wishForm.message.trim()) return;
    const entry = {
      name: wishForm.name.trim(),
      side: wishForm.side,
      message: wishForm.message.trim(),
      at: new Date().toLocaleDateString("vi-VN"),
    };
    setWishes((prev) => [entry, ...prev]);
    setWishForm({ name: "", side: "Nhà Trai", message: "" });
    setWishOk("Cảm ơn bạn đã gửi lời chúc!");
    setTimeout(() => setWishOk(""), 3500);
  }

  function submitRsvp(e) {
    e.preventDefault();
    if (!rsvpForm.name.trim()) return;
    if (rsvpForm.attending === "yes" && rsvpForm.eventIds.length === 0) {
      setRsvpOk("Vui lòng chọn ít nhất một sự kiện.");
      setTimeout(() => setRsvpOk(""), 3000);
      return;
    }
    const list = (() => {
      try {
        return JSON.parse(localStorage.getItem(RSVP_KEY) || "[]");
      } catch {
        return [];
      }
    })();
    list.unshift({ ...rsvpForm, at: new Date().toISOString() });
    localStorage.setItem(RSVP_KEY, JSON.stringify(list));
    setRsvpOk(
      rsvpForm.attending === "yes"
        ? "Đã ghi nhận! Hẹn gặp bạn trong ngày vui."
        : "Cảm ơn bạn đã báo tin. Hẹn gặp lại dịp khác!"
    );
    setTimeout(() => setRsvpOk(""), 4000);
  }

  return (
    <section
      className="guestbook-section section-pad"
      id="guestbook"
      aria-label="Sổ Lưu Bút & Tham Dự"
    >
      <div className="container">
        <header className="section-header">
          <h2 className="section-title" id="guestbook-heading">
            {guestbook.heading}
          </h2>
          <p className="section-subtitle">{guestbook.subtitle}</p>
          <DividerSprig />
        </header>

        <div className="guest-shell">
          <div className="guest-tabs" role="tablist">
            <button
              type="button"
              id="tab-wish"
              role="tab"
              className={tab === "wish" ? "active" : ""}
              aria-selected={tab === "wish"}
              onClick={() => setTab("wish")}
            >
              Gửi lời chúc
            </button>
            <button
              type="button"
              id="tab-rsvp"
              role="tab"
              className={tab === "rsvp" ? "active" : ""}
              aria-selected={tab === "rsvp"}
              onClick={() => setTab("rsvp")}
            >
              Xác nhận tham dự
            </button>
          </div>

          {tab === "wish" && (
            <div className="guest-panel" id="panel-wish" role="tabpanel">
              <form className="guest-form" onSubmit={submitWish}>
                <div className="form-field">
                  <label htmlFor="wish-name">Tên của bạn</label>
                  <input
                    id="wish-name"
                    required
                    placeholder="Ví dụ: Minh Anh"
                    value={wishForm.name}
                    onChange={(e) =>
                      setWishForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </div>

                <div className="form-field">
                  <span className="field-label">Bạn thuộc</span>
                  <div className="choice-pills" role="radiogroup">
                    {["Nhà Trai", "Nhà Gái", "Bạn chung"].map((side) => (
                      <label
                        key={side}
                        className={`choice-pill${wishForm.side === side ? " is-active" : ""}`}
                      >
                        <input
                          type="radio"
                          name="wish-side"
                          value={side}
                          checked={wishForm.side === side}
                          onChange={() => setWishForm((f) => ({ ...f, side }))}
                        />
                        {side}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="wish-message">Lời chúc gửi tới hai bạn</label>
                  <textarea
                    id="wish-message"
                    required
                    placeholder="Nhập lời chúc phúc..."
                    value={wishForm.message}
                    onChange={(e) =>
                      setWishForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </div>

                <p className="chips-label">Gợi ý nhanh:</p>
                <div className="chips" id="wish-chips">
                  {guestbook.wishChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() =>
                        setWishForm((f) => ({ ...f, message: chip }))
                      }
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <button type="submit" className="btn btn-primary btn-block" id="wish-submit">
                  Gửi lời chúc
                </button>
                {wishOk && (
                  <p className="feedback" id="wish-feedback">
                    {wishOk}
                  </p>
                )}
              </form>
            </div>
          )}

          {tab === "rsvp" && (
            <div className="guest-panel" id="panel-rsvp" role="tabpanel">
              <form className="guest-form" onSubmit={submitRsvp}>
                <div className="form-field">
                  <label htmlFor="rsvp-name">Họ và tên *</label>
                  <input
                    id="rsvp-name"
                    required
                    placeholder="Nguyễn Văn A"
                    value={rsvpForm.name}
                    onChange={(e) =>
                      setRsvpForm((f) => ({ ...f, name: e.target.value }))
                    }
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="rsvp-phone">Số điện thoại (không bắt buộc)</label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    placeholder="09xx xxx xxx"
                    value={rsvpForm.phone}
                    onChange={(e) =>
                      setRsvpForm((f) => ({ ...f, phone: e.target.value }))
                    }
                  />
                </div>

                <div className="form-field">
                  <span className="field-label">Bạn có thể đến không?</span>
                  <div className="choice-pills choice-pills-stack" role="radiogroup">
                    <label
                      className={`choice-pill${rsvpForm.attending === "yes" ? " is-active" : ""}`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        checked={rsvpForm.attending === "yes"}
                        onChange={() =>
                          setRsvpForm((f) => ({ ...f, attending: "yes" }))
                        }
                      />
                      Mình sẽ tham dự
                    </label>
                    <label
                      className={`choice-pill${rsvpForm.attending === "no" ? " is-active" : ""}`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        checked={rsvpForm.attending === "no"}
                        onChange={() =>
                          setRsvpForm((f) => ({ ...f, attending: "no" }))
                        }
                      />
                      Tiếc quá, mình bận mất rồi
                    </label>
                  </div>
                </div>

                {rsvpForm.attending === "yes" && (
                  <div className="form-field">
                    <span className="field-label">Sự kiện sẽ tham dự</span>
                    <div className="rsvp-event-list" id="rsvp-events-check">
                      {events.list.map((ev) => {
                        const checked = rsvpForm.eventIds.includes(ev.id);
                        return (
                          <label
                            key={ev.id}
                            className={`rsvp-event-card${checked ? " is-checked" : ""}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleEvent(ev.id)}
                            />
                            <span className="rsvp-check" aria-hidden />
                            <span className="rsvp-event-body">
                              <span className="rsvp-event-side">{ev.side}</span>
                              <span className="rsvp-event-title">{ev.title}</span>
                              <span className="rsvp-event-time">{ev.time}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="form-field">
                  <label htmlFor="rsvp-note">
                    Lời nhắn hoặc lưu ý ăn uống (nếu có)
                  </label>
                  <textarea
                    id="rsvp-note"
                    placeholder="Ví dụ: dị ứng hải sản..."
                    value={rsvpForm.note}
                    onChange={(e) =>
                      setRsvpForm((f) => ({ ...f, note: e.target.value }))
                    }
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block" id="rsvp-submit">
                  Gửi xác nhận
                </button>
                {rsvpOk && (
                  <p className="feedback" id="rsvp-feedback">
                    {rsvpOk}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        <div className="wishes-block">
          <h3>
            Những lời chúc yêu thương{" "}
            <span id="wishes-count">({wishes.length})</span>
          </h3>
          <div id="wishes-list">
            {wishes.map((w, i) => (
              <article className="wish-card" key={`${w.name}-${i}`}>
                <div className="wish-meta">
                  <strong>{w.name}</strong>
                  <span className="wish-side">{w.side}</span>
                  <span>{w.at}</span>
                </div>
                <p>{w.message}</p>
              </article>
            ))}
          </div>
        </div>

        <GiftCta onOpen={onOpenGift} />
      </div>
    </section>
  );
}
