import { images, story } from "../data/content";
import { DividerSprig, IconHeart } from "./Icons";

export default function Story() {
  return (
    <section className="story-section section-pad" id="story" aria-label="Chuyện Tình Yêu">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title" id="story-heading">
            {story.heading}
          </h2>
          <p className="section-subtitle">{story.subtitle}</p>
          <DividerSprig />
        </header>

        <div className="story-timeline" id="story-timeline">
          {story.items.map((item, i) => (
            <article className="story-item" key={item.title}>
              <div className="story-photo">
                <img
                  src={images.story[i]}
                  alt={item.title}
                  loading="lazy"
                  data-zoom="story"
                  tabIndex={0}
                  role="button"
                />
              </div>
              <div className="story-rail">
                {item.heart ? (
                  <span className="story-dot heart">
                    <IconHeart size={16} />
                  </span>
                ) : (
                  <span className="story-dot" />
                )}
              </div>
              <div className="story-copy">
                <p className="story-label">{item.label}</p>
                <h3 className="story-title">{item.title}</h3>
                <p className="story-body">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
