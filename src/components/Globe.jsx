import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { regions } from '../data/content'

const coastlines = [
  [[-168,70],[-135,72],[-120,60],[-105,55],[-95,50],[-83,48],[-80,25],[-97,15],[-108,22],[-117,32],[-128,48],[-145,58]],
  [[-81,12],[-70,10],[-52,5],[-35,-8],[-42,-22],[-50,-35],[-66,-55],[-75,-40],[-78,-15]],
  [[-12,37],[-9,55],[5,58],[20,66],[38,60],[50,49],[43,38],[32,35],[28,45],[18,37],[8,37]],
  [[-17,35],[3,37],[25,31],[34,18],[48,11],[43,-12],[35,-34],[20,-35],[9,-23],[-1,-5],[-11,8],[-17,20]],
  [[30,42],[40,56],[60,68],[90,72],[120,62],[145,54],[160,60],[179,50],[156,35],[142,25],[125,20],[121,5],[105,-2],[95,7],[81,8],[75,19],[60,24],[50,35]],
  [[112,-11],[131,-10],[145,-17],[153,-27],[145,-39],[130,-37],[116,-28]],
  [[46,-13],[50,-16],[49,-25],[45,-24]],[[129,32],[140,36],[142,43],[134,44]],
]
const radians = degrees => degrees * Math.PI / 180
function contains(point, polygon) {
  const [x,y]=point; let hit=false
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const [xi,yi]=polygon[i],[xj,yj]=polygon[j]
    if((yi>y)!==(yj>y)&&x<((xj-xi)*(y-yi))/(yj-yi)+xi)hit=!hit
  }
  return hit
}
function positionOnSphere(lat,lon,radius=1.012){
  const phi=radians(lat),theta=radians(lon)
  return new THREE.Vector3(radius*Math.cos(phi)*Math.sin(theta),radius*Math.sin(phi),radius*Math.cos(phi)*Math.cos(theta))
}
function binaryGeometry(){
  const positions=[],bits=[]
  for(let lat=-58;lat<=76;lat+=3.2)for(let lon=-177;lon<=177;lon+=3.1){
    if(!coastlines.some(poly=>contains([lon,lat],poly)))continue
    const p=positionOnSphere(lat,lon,1.012);positions.push(p.x,p.y,p.z);bits.push((Math.round(lon*13+lat*17)&1)?1:0)
  }
  const geometry=new THREE.BufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  geometry.setAttribute('aBit',new THREE.Float32BufferAttribute(bits,1))
  return geometry
}
function binaryMaterial(){
  const glyph=document.createElement('canvas');glyph.width=128;glyph.height=64
  const ctx=glyph.getContext('2d');ctx.font='bold 55px monospace';ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#ead092'
  ctx.fillText('0',32,34);ctx.fillText('1',96,34)
  const texture=new THREE.CanvasTexture(glyph);texture.colorSpace=THREE.SRGBColorSpace
  return new THREE.ShaderMaterial({
    uniforms:{glyph:{value:texture}},transparent:true,depthTest:true,depthWrite:false,
    vertexShader:`attribute float aBit; varying float vBit; void main(){vBit=aBit; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=clamp(0.075*(250.0/-mv.z),3.4,8.5); gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform sampler2D glyph; varying float vBit; void main(){vec2 uv=gl_PointCoord; uv.x=(uv.x+vBit)*0.5; vec4 c=texture2D(glyph,uv); if(c.a<0.12) discard; gl_FragColor=vec4(c.rgb,c.a*0.86);}`,
  })
}
function addGuides(group){
  const material=new THREE.LineBasicMaterial({color:0xb99750,transparent:true,opacity:.17})
  const addLine=points=>group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),material))
  for(let lat=-60;lat<=60;lat+=30){const points=[];for(let lon=0;lon<=360;lon+=3)points.push(positionOnSphere(lat,lon,1.004));addLine(points)}
  for(let lon=0;lon<180;lon+=30){const points=[];for(let lat=-90;lat<=90;lat+=3)points.push(positionOnSphere(lat,lon,1.004));addLine(points)}
}

export default function Globe({className='',mode='region',focus=null,markers=[],highlight=null,events=[],activeEventIndex=0,showEventPins=true}){
  const hostRef=useRef(null),wrapperRef=useRef(null),pinRef=useRef([])
  const eventsRef=useRef(events),highlightRef=useRef(highlight),activeIndexRef=useRef(activeEventIndex)
  eventsRef.current=events;highlightRef.current=highlight;activeIndexRef.current=activeEventIndex

  useEffect(()=>{
    const host=hostRef.current
    if(!host)return
    let renderer,frame,observer,scrollListener
    const scene=new THREE.Scene()
    const camera=new THREE.PerspectiveCamera(36,1,.1,50)
    const baseDistance=3.65
    camera.position.set(0,0,baseDistance)
    renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setClearColor(0x000000,0)
    renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping
    host.replaceChildren(renderer.domElement)
    renderer.domElement.setAttribute('aria-label','Globe 3D berputar perlahan, dengan benua tersusun dari angka biner')
    const ambient=new THREE.AmbientLight(0xc2b48d,1.25);scene.add(ambient)
    const key=new THREE.DirectionalLight(0xffe1a3,3.1);key.position.set(-3,2,4);scene.add(key)
    const rimLight=new THREE.PointLight(0xb78e3a,5,8);rimLight.position.set(2,-1,-3);scene.add(rimLight)
    const globeGroup=new THREE.Group();scene.add(globeGroup)
    const focusLongitude=16*Math.PI/180
    if(focus)globeGroup.rotation.y=focusLongitude-radians(focus.lon)
    const ocean=new THREE.Mesh(new THREE.SphereGeometry(1,72,56),new THREE.MeshStandardMaterial({color:0x10120f,roughness:.76,metalness:.32}));globeGroup.add(ocean)
    const binary=new THREE.Points(binaryGeometry(),binaryMaterial());globeGroup.add(binary)
    addGuides(globeGroup)
    const outline=new THREE.Mesh(new THREE.SphereGeometry(1.023,64,48),new THREE.MeshBasicMaterial({color:0xd6ad58,side:THREE.BackSide,transparent:true,opacity:.2}));globeGroup.add(outline)
    const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(1.045,56,48),new THREE.ShaderMaterial({vertexShader:`varying vec3 vNormal; void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec3 vNormal; void main(){float rim=pow(1.0-max(dot(normalize(vNormal),vec3(0.0,0.0,1.0)),0.0),2.5);gl_FragColor=vec4(0.78,0.58,0.25,rim*0.21);}`,transparent:true,side:THREE.BackSide,depthWrite:false}));globeGroup.add(atmosphere)

    const points=mode==='place'?(showEventPins?events:[]):mode==='region'?(markers.length?markers:focus?[focus]:[]):regions.map(region=>({id:region.id,name:region.name,lat:region.marker[1],lon:region.marker[0]}))
    pinRef.current=points.map((point,index)=>{
      const normal=positionOnSphere(point.lat,point.lon,1.025)
      const pinRadius=mode==='place'?.011:.006
      const pin=new THREE.Mesh(new THREE.SphereGeometry(pinRadius,14,10),new THREE.MeshBasicMaterial({color:0x987744}));pin.position.copy(normal);globeGroup.add(pin)
      pin.userData.point=point
      const ring=new THREE.Mesh(new THREE.RingGeometry(pinRadius*1.45,pinRadius*2.15,28),new THREE.MeshBasicMaterial({color:0xc7a258,side:THREE.DoubleSide,transparent:true,opacity:.7}));ring.position.copy(normal.clone().multiplyScalar(1.003));ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal.clone().normalize());globeGroup.add(ring)
      return {pin,ring,index}
    })

    const resize=()=>{const width=Math.max(1,host.clientWidth),height=Math.max(1,host.clientHeight);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix()}
    observer=new ResizeObserver(resize);observer.observe(host);resize()
    scrollListener=()=>{
      const clamp=value=>Math.max(0,Math.min(1,value))
      let progress=clamp(window.scrollY/Math.max(520,window.innerHeight*.9))
      if(mode==='place'){
        const timeline=document.querySelector('.timeline-section')
        const timelineTop=timeline?.getBoundingClientRect().top
        progress=timelineTop===undefined?0:clamp((window.innerHeight*.92-timelineTop)/Math.max(240,window.innerHeight*.42))
      }
      if(wrapperRef.current){
        const compact=window.innerWidth<760
        const shift=mode==='region'?(compact?-5:-46):mode==='place'?(compact?-6:-49):0
        const scale=mode==='region'?(compact?1.01:1.04):mode==='place'?(compact?1.03:1.04):1
        wrapperRef.current.style.setProperty('--globe-shift',`${progress*shift}vw`)
        wrapperRef.current.style.setProperty('--globe-scale',String(1+progress*(scale-1)))
      }
    }
    window.addEventListener('scroll',scrollListener,{passive:true})
    scrollListener()
    let dragging=false,lastX=0,lastY=0,lastInteraction=performance.now(),lastTimelineIndex=activeIndexRef.current
    let lastAimKey=focus?`focus:${focus.name}`:'',needsAim=false
    const onPointerDown=event=>{dragging=true;lastX=event.clientX;lastY=event.clientY;lastInteraction=performance.now();host.setPointerCapture?.(event.pointerId)}
    const onPointerMove=event=>{
      if(!dragging)return
      const dx=event.clientX-lastX,dy=event.clientY-lastY;lastX=event.clientX;lastY=event.clientY
      globeGroup.rotation.y+=dx*.005
      lastInteraction=performance.now()
    }
    const onPointerUp=()=>{dragging=false;lastInteraction=performance.now()}
    host.addEventListener('pointerdown',onPointerDown);host.addEventListener('pointermove',onPointerMove);host.addEventListener('pointerup',onPointerUp);host.addEventListener('pointercancel',onPointerUp)
    let elapsed=0
    const animate=()=>{
      frame=requestAnimationFrame(animate);elapsed+=.016
      const now=performance.now()
      if(mode==='place'&&activeIndexRef.current!==lastTimelineIndex){lastTimelineIndex=activeIndexRef.current;lastInteraction=now}
      const resting=now-lastInteraction>1900
      const target=mode==='region'?(highlightRef.current||focus):mode==='place'?(eventsRef.current[activeIndexRef.current]||focus):null
      const targetKey=target?(target.city?`event:${target.city}`:target.id?`marker:${target.id}`:`focus:${target.name}`):''
      if(targetKey&&targetKey!==lastAimKey){lastAimKey=targetKey;needsAim=true;lastInteraction=now}
      if(!target&&lastAimKey.startsWith('marker:')&&mode==='region'){lastAimKey=`focus:${focus?.name}`;needsAim=true;lastInteraction=now}
      if(needsAim&&!dragging&&target){
        const targetYaw=focusLongitude-radians(target.lon)
        const delta=THREE.MathUtils.euclideanModulo(targetYaw-globeGroup.rotation.y+Math.PI,Math.PI*2)-Math.PI
        globeGroup.rotation.y+=delta*.045
        if(Math.abs(delta)<.003)needsAim=false
      }
      const canAutoRotate=mode==='home'||(mode==='region'&&!highlightRef.current)
      if(!dragging&&resting&&!needsAim&&canAutoRotate)globeGroup.rotation.y+=.00032
      for(const {pin,ring,index} of pinRef.current){
        const point=pin.userData.point
        const active=mode==='place'&&eventsRef.current.length>0&&index===activeIndexRef.current
        const selected=active||(mode==='region'&&highlightRef.current?.id===point.id)
        pin.material.color.set(selected?0xffdfa0:0x92713c)
        ring.material.color.set(selected?0xf0c96e:0xa88749)
        ring.material.opacity=selected ? .9 : .48
        const pulse=selected?1+Math.sin(elapsed*2.5)*.14:1
        pin.scale.setScalar(pulse);ring.scale.setScalar(pulse)
      }
      renderer.render(scene,camera)
    }
    animate()
    return()=>{
      cancelAnimationFrame(frame);window.removeEventListener('scroll',scrollListener);observer?.disconnect()
      host.removeEventListener('pointerdown',onPointerDown);host.removeEventListener('pointermove',onPointerMove);host.removeEventListener('pointerup',onPointerUp);host.removeEventListener('pointercancel',onPointerUp)
      binary.material.uniforms.glyph.value.dispose()
      scene.traverse(item=>{item.geometry?.dispose();if(Array.isArray(item.material))item.material.forEach(material=>material.dispose());else item.material?.dispose()})
      renderer?.dispose();renderer?.domElement.remove();pinRef.current=[]
    }
  },[mode,focus?.lat,focus?.lon,markers.length,events.length,showEventPins])

  return <div ref={wrapperRef} className={`globe-wrap globe-wrap--${mode} ${className}`}>
    <div className="globe-stage" ref={hostRef}/>
    {mode==='place'&&showEventPins&&events[activeEventIndex]&&<button type="button" className="globe-timeline-cards" aria-label={`Lihat peristiwa ${events[activeEventIndex].title}`} onClick={()=>document.getElementById(`timeline-event-${activeEventIndex}`)?.scrollIntoView({behavior:'smooth',block:'center'})}><span className="globe-timeline-card"><small>{events[activeEventIndex].year} · {events[activeEventIndex].city}</small><b>{events[activeEventIndex].title}</b></span></button>}
  </div>
}
