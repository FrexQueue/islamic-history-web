import Globe from './Globe'

export default function RegionGlobe({region,places,highlight}){
  const markers=places.map(place=>({
    id:place.id,
    name:place.name,
    lat:place.coords[1],
    lon:place.coords[0],
  }))
  const focused=highlight?{
    id:highlight.id,
    lat:highlight.coords[1],
    lon:highlight.coords[0],
  }:null

  return <Globe
    className="region-globe"
    mode="region"
    focus={{name:region.name,lat:region.marker[1],lon:region.marker[0]}}
    markers={markers}
    highlight={focused}
  />
}
