import { coupleBios, family, images } from "../data/content";
import { DividerSprig, IconHeart } from "./Icons";

export default function Couple() {
  return (
    <section className="couple-section section-pad" id="couple" aria-label="Cô Dâu & Chú Rể">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title" id="couple-heading">
            Cô Dâu &amp; Chú Rể
          </h2>
          <DividerSprig />
        </header>

        <div className="lineage-plaque" id="lineage-plaque">
          <div className="lineage-side">
            <p className="side-title" id="family-groom-title">
              {family.groom.title}
            </p>
            <p className="parents">
              <span id="family-groom-father">{family.groom.father}</span>
              <br />
              <span id="family-groom-mother">{family.groom.mother}</span>
            </p>
            <p className="place" id="family-groom-location">
              {family.groom.location}
            </p>
          </div>
          <div className="lineage-divider" aria-hidden />
          <div className="lineage-side">
            <p className="side-title" id="family-bride-title">
              {family.bride.title}
            </p>
            <p className="parents">
              <span id="family-bride-father">{family.bride.father}</span>
              <br />
              <span id="family-bride-mother">{family.bride.mother}</span>
            </p>
            <p className="place" id="family-bride-location">
              {family.bride.location}
            </p>
          </div>
        </div>

        <div className="couple-portraits">
          <article className="portrait-card">
            <div className="arch-frame">
              <img
                id="groom-photo"
                src={images.groom}
                alt={coupleBios.groom.name}
                className="active"
                loading="lazy"
                data-zoom="couple"
                tabIndex={0}
                role="button"
              />
            </div>
            <p className="portrait-role" id="groom-role">
              {coupleBios.groom.role}
            </p>
            <h3 className="portrait-name" id="groom-name">
              {coupleBios.groom.name}
            </h3>
            <p className="portrait-bio" id="groom-bio">
              {coupleBios.groom.bio}
            </p>
          </article>

          <div className="couple-heart" aria-hidden>
            <IconHeart size={18} />
          </div>

          <article className="portrait-card">
            <div className="arch-frame">
              <img
                id="bride-photo"
                src={images.bride}
                alt={coupleBios.bride.name}
                className="active"
                loading="lazy"
                data-zoom="couple"
                tabIndex={0}
                role="button"
              />
            </div>
            <p className="portrait-role" id="bride-role">
              {coupleBios.bride.role}
            </p>
            <h3 className="portrait-name" id="bride-name">
              {coupleBios.bride.name}
            </h3>
            <p className="portrait-bio" id="bride-bio">
              {coupleBios.bride.bio}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
