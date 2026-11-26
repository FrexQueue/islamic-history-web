import { Link } from 'react-router-dom'

export default function PlaceCard({ place, index = 0, onHighlight, onClearHighlight }) {
  return <Link to={`/wilayah/${place.region}/${place.id}`} className="place-card reveal" style={{ '--delay': `${index * 70}ms` }} onMouseEnter={() => onHighlight?.(place)} onMouseLeave={onClearHighlight} onFocus={() => onHighlight?.(place)} onBlur={onClearHighlight}><div className="place-card-top"><span className="eyebrow">{place.period}</span><span>0{index + 1}</span></div><h2>{place.name}</h2><p>{place.subtitle}</p><span className="place-link">Jelajahi kisah <b>↗</b></span></Link>
}
