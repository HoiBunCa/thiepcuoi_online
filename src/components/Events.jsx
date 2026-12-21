import { events } from "../data/content";
import { DividerSprig } from "./Icons";

function Calendar() {
  const { year, month, monthLabel, yearLabel, highlightDays } = events.calendar;
  const firstDow = new Date(year, month, 1).getDay(); // 0=CN
  // Convert to Mon-first: Mon=0 ... Sun=6
  const offset = (firstDow + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  const dows = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  return (
    <aside className="calendar-card">
      <p style={{ fontSize: "0.75rem", color: "var(--ink-muted)", letterSpacing: "0.08em" }}>
        Save the Date
      </p>
      <h3>{monthLabel}</h3>
      <p className="calendar-year">{yearLabel}</p>
      <div className="calendar-grid" id="calendar-grid">
        {dows.map((d) => (
          <div key={d} className="dow" role="columnheader">
            {d}
          </div>
        ))}
        {cells.map((day, i) =>
          day == null ? (
            <div key={`e-${i}`} />
          ) : (
            <div
              key={day}
              className={`day${highlightDays.includes(day) ? " highlight" : ""}`}
            >
              {day}
            </div>
          )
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
                <p className="event-side">{ev.side}</p>
                <h3>{ev.title}</h3>
                <ul className="event-meta">
                  <li>
                    {ev.time}
                    <br />
                    {ev.lunar}
                  </li>
                  <li>{ev.address}</li>
                </ul>
                <div className="event-actions">
                  <a
                    className="btn btn-outline"
                    href={ev.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Xem bản đồ
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
