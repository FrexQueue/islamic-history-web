import { Link } from "react-router-dom";

const creators = [
  {
    number: "01",
    role: "DEVELOPMENT & PEMROGRAMAN",
    name: "Muhammad Fakhrizqi",
    photo: "/images/muhammad-fakhrizqi.png",
    description:
      "Mengatur tahap development dan pemrograman website, dari sketsa hingga tahap deployment.",
  },
  {
    number: "02",
    role: "IDE · RISET · PENULISAN",
    name: "Alif Zulhilmi Aqeel Kemur",
    photo: "/images/alif-zulhilmi-aqeel-kemur.jpg",
    description:
      "Menyusun ide, riset, penulisan, dan dokumentasi tentang peradaban Islam.",
  },
];

function PortraitPlaceholder({ number }) {
  return (
    <div
      className="creator-portrait"
      role="img"
      aria-label={`Slot foto profil ${number}`}
    >
      <svg viewBox="0 0 520 360" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="518"
          height="358"
          fill="#10110e"
          stroke="rgba(209,179,107,.38)"
        />
        <circle
          cx="260"
          cy="128"
          r="58"
          fill="none"
          stroke="#b89a58"
          strokeWidth="2"
        />
        <path
          d="M145 315c10-75 52-112 115-112s105 37 115 112"
          fill="none"
          stroke="#b89a58"
          strokeWidth="2"
        />
        <path
          d="M34 34h54M34 34v54M486 34h-54M486 34v54M34 326h54M34 326v-54M486 326h-54M486 326v-54"
          fill="none"
          stroke="#d1b36b"
          strokeWidth="2"
        />
        <text
          x="260"
          y="344"
          textAnchor="middle"
          fill="#9d8a5c"
          fontSize="10"
          letterSpacing="3"
        >
          FOTO PEMBUAT · {number}
        </text>
      </svg>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="breadcrumbs">
            <Link to="/">Atlas</Link>
            <span> / </span>About
          </div>
          <span className="eyebrow">TENTANG PROYEK</span>
          <h1>
            Jejak yang
            <br />
            <em>menyatukan dunia.</em>
          </h1>
          <p>
            Atlas Peradaban Islam adalah ruang belajar digital untuk menelusuri
            perkembangan sejarah Islam melalui wilayah, tempat, dan warisan yang
            membentuk dunia.
          </p>
        </div>
      </section>
      <section className="about-summary">
        <article>
          <span className="eyebrow">RINGKASAN WEBSITE</span>
          <h2>Sebuah atlas untuk kisah lintas benua.</h2>
          <p>
            Website ini merangkum perjalanan peradaban Islam dari Asia, Eropa,
            Afrika, Australia, hingga Amerika. Setiap wilayah menghubungkan
            pembaca dengan kisah negara atau daerah, pusat ilmu, tokoh, serta
            peninggalan sejarahnya.
          </p>
        </article>
        <article>
          <span className="eyebrow">TUJUAN WEBSITE</span>
          <h2>Membuka jalan untuk memahami.</h2>
          <p>
            Tujuannya adalah menghadirkan materi sejarah dalam bentuk yang mudah
            dijelajahi dan memberi konteks pada keragaman pengalaman masyarakat
            Muslim. Linimasa dan peta membantu pembaca melihat hubungan
            antarkota serta perubahan dari masa ke masa.
          </p>
        </article>
      </section>
      <section className="creators-section">
        <div className="creators-heading">
          <span className="eyebrow">DI BALIK ATLAS</span>
          <h2>Pembuat website.</h2>
          <p>
            Proyek ini disusun melalui kolaborasi dan rasa ingin tahu terhadap
            sejarah dunia Islam.
          </p>
        </div>
        <div className="creator-grid">
          {creators.map((person) => (
            <article className="creator-card" key={person.number}>
              {person.photo ? (
                <div className="creator-portrait">
                  <img src={person.photo} alt={`Foto ${person.name}`} />
                </div>
              ) : (
                <PortraitPlaceholder number={person.number} />
              )}
              <div className="creator-copy">
                <span className="eyebrow">{person.role}</span>
                <h3>{person.name}</h3>
                <p>{person.description}</p>
                <span className="creator-number">{person.number} / 02</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="about-cta">
        <span className="eyebrow">LANJUTKAN PENJELAJAHAN</span>
        <h2>Mulai dari sebuah wilayah.</h2>
        <Link to="/wilayah/asia" className="button button-gold">
          Jelajahi atlas <span>↗</span>
        </Link>
      </section>
    </div>
  );
}
