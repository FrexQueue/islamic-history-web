import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import HomeGlobe from "./components/HomeGlobe";
import RegionGlobe from "./components/RegionGlobe";
import PlaceGlobe from "./components/PlaceGlobe";
import RegionCard from "./components/RegionCard";
import PlaceCard from "./components/PlaceCard";
import {
  cityCoordinates,
  places,
  placesInRegion,
  regionFor,
  regions,
} from "./data/content";

export function Home() {
  return (
    <>
      <section className="home-hero home-hero--orbital">
        <div className="home-globe-background">
          <HomeGlobe />
        </div>
        <div className="hero-text hero-text--center">
          <span className="eyebrow eyebrow-line">
            SEJARAH DUNIA ISLAM
          </span>
          <h1>
            Jejak yang
            <br />
            <em>membentuk dunia.</em>
          </h1>
          <p>
            Perjalanan peradaban Islam melintasi benua, zaman, dan kebudayaan.
            Jelajahi kisah kota-kota ilmu dan warisan yang terus hidup.
          </p>
          <button
            type="button"
            className="button button-gold"
            onClick={() =>
              document
                .getElementById("jelajahi")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Jelajahi atlas <span>↓</span>
          </button>
        </div>
      </section>
      <section className="intro-section content-wrap">
        <div className="section-marker">
          I<br />
          <span>—</span>
          <br />V
        </div>
        <div className="intro-main">
          <span className="eyebrow">GAMBARAN UMUM</span>
          <h2>
            Peradaban yang tumbuh
            <br />
            dalam perjumpaan.
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            Sejak abad ke-7, jaringan Islam berkembang dari Jazirah Arab menjadi
            peradaban lintas benua. Kota, pelabuhan, dan pusat belajar
            menghubungkan beragam masyarakat dalam pertukaran gagasan, ilmu,
            karya seni, dan perdagangan.
          </p>
          <p>
            Perjalanannya tidak seragam. Setiap tempat memiliki tokoh, tradisi,
            dan pengalaman sejarahnya sendiri—dibentuk oleh perjumpaan antara
            ajaran Islam dengan konteks lokal.
          </p>
        </div>
      </section>
      <section className="world-band">
        <div className="world-head content-wrap">
          <span className="eyebrow">14 ABAD · 05 WILAYAH</span>
          <h2>
            Dari pusat ilmu ke
            <br />
            <em>cakrawala baru.</em>
          </h2>
          <p>
            Peta perjalanan yang terus berkembang, melintasi jalan darat dan
            samudra.
          </p>
        </div>
        <div className="world-stats content-wrap">
          <div>
            <strong>1.400+</strong>
            <span>TAHUN JEJAK SEJARAH</span>
          </div>
          <div>
            <strong>11</strong>
            <span>KISAH LOKAL</span>
          </div>
          <div>
            <strong>5</strong>
            <span>WILAYAH DUNIA</span>
          </div>
          <Link to="/wilayah/asia" className="text-link">
            Mulai menjelajah <b>↗</b>
          </Link>
        </div>
      </section>
      <section className="region-list content-wrap" id="jelajahi">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PILIH TITIK PERJALANAN</span>
            <h2>Jelajahi wilayah.</h2>
          </div>
          <p>
            Setiap wilayah menyimpan kisah perkembangan dan warisan yang
            berbeda.
          </p>
        </div>
        {regions.map((region, index) => (
          <RegionCard key={region.id} region={region} index={index} />
        ))}
      </section>
    </>
  );
}

export function RegionPage() {
  const { regionId } = useParams(),
    region = regionFor(regionId);
  const [hoveredPlace, setHoveredPlace] = useState(null);
  useEffect(() => setHoveredPlace(null), [regionId]);
  if (!region) return <Navigate to="/" replace />;
  const placesList = placesInRegion(region);
  return (
    <section className="region-page-layout">
      <aside className="region-globe-column" aria-hidden="true">
        <div className="region-globe-sticky">
          <RegionGlobe
            region={region}
            places={placesList}
            highlight={hoveredPlace}
          />
        </div>
      </aside>
      <div className="region-page-content">
        <section className="category-hero">
          <div className="category-copy">
            <div className="breadcrumbs">
              <Link to="/">Atlas</Link>
              <span> / </span>
              {region.name}
            </div>
            <span className="eyebrow">WILAYAH {region.number} · 05</span>
            <h1>
              Kisah Islam
              <br />
              <em>di {region.name}.</em>
            </h1>
            <p>{region.intro}</p>
          </div>
        </section>
      </div>
      <section className="places-section region-places-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">KOTA · TOKOH · WARISAN</span>
            <h2>Telusuri lebih dekat.</h2>
          </div>
          <p>
            Pilih sebuah kisah untuk melihat garis waktu dan warisan
            peradabannya.
          </p>
        </div>
        <div className="place-grid">
          {placesList.map((place, index) => (
            <PlaceCard
              key={place.id}
              place={place}
              index={index}
              onHighlight={setHoveredPlace}
              onClearHighlight={() => setHoveredPlace(null)}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

function TimelineItems({ timeline, onActive }) {
  const listRef = useRef(null);
  useEffect(() => {
    const nodes = [
      ...(listRef.current?.querySelectorAll(".timeline-item") || []),
    ];
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        visible.sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top - window.innerHeight * 0.45) -
            Math.abs(b.boundingClientRect.top - window.innerHeight * 0.45),
        );
        onActive(Number(visible[0].target.dataset.index));
      },
      { rootMargin: "-18% 0px -42% 0px", threshold: [0, 0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [timeline, onActive]);
  return (
    <div className="timeline" ref={listRef}>
      {timeline.map(([year, title, body, city], index) => (
        <article
          className="timeline-item"
          id={`timeline-event-${index}`}
          data-index={index}
          key={year}
        >
          <div className="timeline-dot" />
          <span className="timeline-year">{year}</span>
          <h3>{title}</h3>
          <p>{body}</p>
          <span className="timeline-place">⌖ &nbsp;{city}</span>
          <span className="timeline-count">
            {String(index + 1).padStart(2, "0")} / 05
          </span>
        </article>
      ))}
    </div>
  );
}

export function PlacePage() {
  const { regionId, placeId } = useParams(),
    place = places[placeId];
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTimelinePins, setShowTimelinePins] = useState(false);
  const timelineSectionRef = useRef(null);
  useEffect(() => {
    setShowTimelinePins(false);
    setActiveIndex(0);
    const section = timelineSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowTimelinePins(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [placeId]);
  if (!place || place.region !== regionId) return <Navigate to="/" replace />;
  const region = regionFor(place.region);
  const eventPoints = place.timeline.map(([year, title, , city]) => {
    const [lat, lon] = cityCoordinates[city] || [
      place.coords[1],
      place.coords[0],
    ];
    return { year, title, city, lat, lon };
  });
  return (
    <>
      <section className="place-detail-layout">
        <aside className="place-globe-column">
          <div className="place-globe-sticky">
            <PlaceGlobe
              place={place}
              events={eventPoints}
              activeIndex={activeIndex}
              showPoints={showTimelinePins}
            />
          </div>
        </aside>
        <div className="place-detail-content">
          <section className="detail-hero">
            <div>
              <div className="breadcrumbs">
                <Link to="/">Atlas</Link>
                <span> / </span>
                <Link to={`/wilayah/${region.id}`}>{region.name}</Link>
                <span> / </span>
                {place.name}
              </div>
              <span className="eyebrow">
                {region.name.toUpperCase()} · {place.period.toUpperCase()}
              </span>
              <h1>
                {place.name}
                <br />
                <em>dan warisan Islam.</em>
              </h1>
              <p>{place.subtitle}</p>
              <button
                type="button"
                className="button button-outline"
                onClick={() =>
                  document
                    .getElementById("linimasa")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Telusuri garis waktu <span>↓</span>
              </button>
            </div>
          </section>
          <section className="story-intro">
            <span className="eyebrow">KONTEKS SEJARAH</span>
            <div>
              <h2>
                Jejak yang berlapis,
                <br />
                warisan yang hidup.
              </h2>
              <p>{place.overview}</p>
              <p>{place.heritage}</p>
            </div>
          </section>
          <section
            className="timeline-section"
            id="linimasa"
            ref={timelineSectionRef}
          >
            <div className="timeline-heading">
              <span className="eyebrow">
                LINIMASA · {place.name.toUpperCase()}
              </span>
              <h2>
                Perjalanan
                <br />
                <em>dari masa ke masa.</em>
              </h2>
            </div>
            <TimelineItems
              timeline={place.timeline}
              onActive={setActiveIndex}
            />
          </section>
        </div>
      </section>
      <section className="next-region next-region--after">
        <Link to={`/wilayah/${region.id}`}>
          <span>LANJUTKAN PENJELAJAHAN</span>
          <h2>
            Kembali ke {region.name} <b>↗</b>
          </h2>
        </Link>
      </section>
    </>
  );
}
