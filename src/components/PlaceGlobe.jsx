import Globe from './Globe'

export default function PlaceGlobe({place,events,activeIndex,showPoints}){
  return <Globe className="place-globe" mode="place" focus={{name:place.name,label:place.name,lat:place.coords[1],lon:place.coords[0]}} events={showPoints?events:[]} activeEventIndex={activeIndex}/>
}
