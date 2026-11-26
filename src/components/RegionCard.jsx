import { Link } from 'react-router-dom'
import { placesInRegion } from '../data/content'

export default function RegionCard({ region, index = 0 }) {
  return <Link to={`/wilayah/${region.id}`} className="region-card reveal" style={{ '--delay': `${index * 80}ms` }}><span className="region-number">{region.number}</span><div className="region-copy"><span className="eyebrow">WILAYAH · {placesInRegion(region).length} {region.id === 'australia' || region.id === 'amerika' ? 'DAERAH' : 'NEGARA PILIHAN'}</span><h2>{region.name}</h2><p>{region.intro}</p></div><span className="arrow-mark" aria-hidden="true">↗</span></Link>
}
