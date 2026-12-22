import { events, site } from "../data/content";
import { canChiYear, solarToLunar } from "../utils/lunar";
import { DividerSprig, IconHeart, IconMapPin } from "./Icons";
import Monogram from "./Monogram";

const DOWS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const pad = (n) => String(n).padStart(2, "0");

function eventDay(ev, year, month) {
  const match = ev.time.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!match) return null;
  const [, d, m, y] = match.map(Number);
  return y === year && m === month ? d : null;
}

function Calendar() {
  const { year, month } = events.calendar;
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  const lunarYear = solarToLunar(15, month, year).year;

  const notesByDay = new Map();
  events.list.forEach((ev) => {
    const day = eventDay(ev, year, month);
    if (day == null) return;
    const labels = notesByDay.get(day) ?? [];
    labels.push(ev.short ?? ev.title);
    notesByDay.set(day, labels);
  });
  const notes = [...notesByDay.entries()].sort(([a], [b]) => a - b);

  const cells = Array.from({ length: offset }, () => null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    const lunar = solarToLunar(d, month, year);
    cells.push({
      day: d,
      lunar: lunar.day === 1 ? `1/${lunar.month}${lunar.leap ? "N" : ""}` : String(lunar.day),
      lunarStart: lunar.day === 1,
      highlight: notesByDay.has(d),
    });
  }

  return (
    <aside className="calendar-card" aria-label={`Lịch tháng ${month} năm ${year}`}>
      <div className="calendar-inner">
        <div className="calendar-mono" aria-hidden>
          <Monogram text={site.monogram} size={46} />
        </div>
        <p className="calendar-eyebrow">Save the Date</p>
        <h3>Tháng {month}</h3>
        <p className="calendar-year">
          {year} · Năm {canChiYear(lunarYear)}
        </p>

        <div className="calendar-grid" id="calendar-grid" role="grid">
          {DOWS.map((d) => (
            <div key={d} className={`dow${d === "CN" ? " is-sunday" : ""}`} role="columnheader">
              {d}
            </div>
          ))}
          {cells.map((cell, i) =>
            cell == null ? (
              <div key={`e-${i}`} />
            ) : (
              <div
                key={cell.day}
                className={`day${cell.highlight ? " is-wedding" : ""}`}
                role="gridcell"
              >
                <span className="day-solar">
                  {cell.highlight && <IconHeart size={30} />}
                  <span>{cell.day}</span>
                </span>
                <span className={`day-lunar${cell.lunarStart ? " is-start" : ""}`}>
                  {cell.lunar}
                </span>
              </div>
            )
          )}
        </div>

        {notes.length > 0 && (
          <ul className="calendar-notes">
            {notes.map(([day, labels]) => (
              <li key={day}>
                <IconHeart size={13} />
                <span>
                  <strong>
                    {pad(day)}/{pad(month)}
                  </strong>{" "}
                  · {labels.join(" & ")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

export default function Events() {
  return (
    <section className="events-section section-pad" id="events" aria-label="Sự Kiện Cưới">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title" id="events-heading">
            {events.heading}
          </h2>
          <p className="section-subtitle">{events.subtitle}</p>
          <DividerSprig />
        </header>

        <div className="events-layout">
          <Calendar />
          <div id="events-list">
            {events.list.map((ev) => (
              <article className="event-card" key={ev.id}>
                <header className="event-head">
                  <div>
                    <p className="event-side">{ev.side}</p>
                    <h3>{ev.title}</h3>
                  </div>
                  <a
                    className="btn btn-outline event-map-btn"
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <IconMapPin />
                    Xem bản đồ
                  </a>
                </header>
                <ul className="event-meta">
                  <li>
                    {ev.time}
                    <br />
                    {ev.lunar}
                  </li>
                  <li>{ev.address}</li>
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
