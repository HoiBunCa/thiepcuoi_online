import { useMemo, useState } from "react";
import { albumFilters, images } from "../data/content";
import useScrollLock from "../hooks/useScrollLock";
import { DividerSprig, IconClose } from "./Icons";

const PAGE = 12;

export default function Album() {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(PAGE);
  const [lightbox, setLightbox] = useState(null);
  useScrollLock(Boolean(lightbox));

  const filtered = useMemo(() => {
    if (filter === "all") return images.album;
    return images.album.filter((p) => p.category === filter);
  }, [filter]);

  const shown = filtered.slice(0, visible);
  const progress = filtered.length
    ? Math.min(100, Math.round((shown.length / filtered.length) * 100))
    : 0;

  return (
    <section className="album-section section-pad" id="album" aria-label="Album Hình Cưới">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title" id="album-heading">
            Album Hình Cưới
          </h2>
          <DividerSprig />
        </header>

        <div className="album-filters" id="album-filters" role="tablist">
          {albumFilters.map((f) => {
            const count =
              f.id === "all"
                ? images.album.length
                : images.album.filter((p) => p.category === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                className={filter === f.id ? "active" : ""}
                aria-selected={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  setVisible(PAGE);
                }}
              >
                {f.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="album-grid" id="album-grid">
          {shown.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="album-item"
              aria-label={`Xem ${photo.alt}`}
              onClick={() => setLightbox(photo)}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
        </div>

        <div className="album-footer" id="album-footer">
          <p id="album-progress-text">
            Đang hiển thị {shown.length} / {filtered.length} ảnh
          </p>
          <div className="album-progress" aria-hidden>
            <span id="album-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          {shown.length < filtered.length && (
            <button
              type="button"
              className="btn btn-outline"
              id="album-load-more"
              onClick={() => setVisible((v) => v + PAGE)}
            >
              Xem thêm {Math.min(PAGE, filtered.length - shown.length)} ảnh cưới
            </button>
          )}
        </div>
      </div>

      {lightbox && (
        <div
          className="lightbox"
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Đóng"
            onClick={() => setLightbox(null)}
          >
            <IconClose />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
