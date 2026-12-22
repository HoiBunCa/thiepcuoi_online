import { useEffect, useMemo, useRef, useState } from "react";
import { albumFilters, images } from "../data/content";
import { DividerSprig } from "./Icons";

const PAGE = 12;
/* Phải khớp với grid-auto-rows và column-gap của .album-grid */
const ROW_PX = 2;
const GAP_PX = 12;
const DEFAULT_RATIO = 4 / 3;

function useWidth(ref) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => setWidth(el.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}

export default function Album() {
  const [filter, setFilter] = useState("all");
  const [visible, setVisible] = useState(PAGE);
  const [ratios, setRatios] = useState({});
  const sizerRef = useRef(null);
  const columnWidth = useWidth(sizerRef);

  const ratioOf = (photo) =>
    ratios[photo.id] ??
    (photo.width && photo.height ? photo.height / photo.width : DEFAULT_RATIO);

  const handleLoad = (photo, e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const ratio = naturalHeight / naturalWidth;
    if (Math.abs(ratio - ratioOf(photo)) < 0.01) return;
    setRatios((prev) => ({ ...prev, [photo.id]: ratio }));
  };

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
          <span className="album-sizer" ref={sizerRef} aria-hidden />
          {shown.map((photo) => {
            const ratio = ratioOf(photo);
            const span = columnWidth
              ? Math.ceil((columnWidth * ratio + GAP_PX) / ROW_PX)
              : undefined;
            return (
              <button
                key={photo.id}
                type="button"
                className="album-item"
                aria-label={`Xem ${photo.alt}`}
                data-zoom="album"
                style={{
                  aspectRatio: `1 / ${ratio}`,
                  gridRowEnd: span ? `span ${span}` : undefined,
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  onLoad={(e) => handleLoad(photo, e)}
                />
              </button>
            );
          })}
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
    </section>
  );
}
