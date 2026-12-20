import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { hubs, routes } from './data'

type Props = { theme: 'dark' | 'light'; focus?: string; selectedRoute?: string; onHub: (hub: string) => void }
const rad = Math.PI / 180
const vectorFor = (lon: number, lat: number, radius: number) => { const phi = (90 - lat) * rad; const theta = (lon + 180) * rad; return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta)) }

export default function Earth({ theme, focus, selectedRoute, onHub }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const focusRef = useRef<string | undefined>(focus)
  const routeRef = useRef<string | undefined>(selectedRoute)
  const hubClick = useRef(onHub)
  useEffect(() => { focusRef.current = focus }, [focus])
  useEffect(() => { routeRef.current = selectedRoute }, [selectedRoute])
  useEffect(() => { hubClick.current = onHub }, [onHub])
  useEffect(() => {
    const element = host.current
    if (!element) return
    let dead = false
    let frame = 0
    let initialized = false
    let renderer: THREE.WebGLRenderer | undefined
    let observer: ResizeObserver | undefined
    let visibility: (() => void) | undefined
    let teardown: (() => void) | undefined
    const timer = window.setTimeout(() => {
      if (!element.isConnected || dead) return
      let gl: WebGLRenderingContext | null = null
      try { gl = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true }) as WebGLRenderingContext | null } catch { gl = null }
      if (!gl) { element.classList.add('gl-fallback'); return }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      const isLight = theme === 'light'
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(31, element.clientWidth / Math.max(element.clientHeight, 1), .1, 100)
      camera.position.z = 4.2
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
      renderer.setSize(element.clientWidth, element.clientHeight)
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.setClearColor(0x000000, 0)
      element.appendChild(renderer.domElement)
      const globe = new THREE.Group(); scene.add(globe)
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.16, 96, 64), new THREE.MeshPhongMaterial({ color: isLight ? 0xd9e7f0 : 0x10284b, specular: isLight ? 0x53738b : 0x2a5588, shininess: isLight ? 18 : 42, emissive: isLight ? 0x07131e : 0x06132b, emissiveIntensity: isLight ? .14 : .52 })); globe.add(sphere)
      const light = new THREE.DirectionalLight(isLight ? 0xffffff : 0x9cc9ff, isLight ? 2.8 : 2.2); light.position.set(3, 2, 4); scene.add(light); scene.add(new THREE.AmbientLight(isLight ? 0xd4e7f5 : 0x7598cf, isLight ? .95 : .5))
      const halo = new THREE.Mesh(new THREE.SphereGeometry(1.2, 48, 48), new THREE.MeshBasicMaterial({ color: isLight ? 0x71a3c6 : 0x228cff, transparent: true, opacity: isLight ? .055 : .10, side: THREE.BackSide })); globe.add(halo)
      const seed = 1937; let state = seed; const random = () => { state = (state * 16807) % 2147483647; return (state - 1) / 2147483646 }
      const landDots: THREE.Vector3[] = []
      for (let i = 0; i < 4200; i++) { const y = 1 - random() * 2; const lat = Math.asin(y) / rad; const lon = random() * 360 - 180; const continents = ((lon > -168 && lon < -42 && lat > -55 && lat < 74) || (lon > -12 && lon < 178 && lat > -36 && lat < 71)); const mask = Math.sin(lon * .095 + lat * .07) + Math.cos(lon * .19 - lat * .11) + Math.sin(lat * .29) > .8; if (continents && mask) landDots.push(vectorFor(lon, lat, 1.168)) }
      const landGeo = new THREE.BufferGeometry().setFromPoints(landDots); const landMaterial = new THREE.PointsMaterial({ color: isLight ? 0x668da8 : 0x6fa8de, size: isLight ? .010 : .012, transparent: true, opacity: isLight ? .62 : .72, sizeAttenuation: true }); globe.add(new THREE.Points(landGeo, landMaterial))
      const lightsDots = Object.values(hubs).map(([lon, lat]) => vectorFor(lon, lat, 1.174)); const lightGeo = new THREE.BufferGeometry().setFromPoints(lightsDots); globe.add(new THREE.Points(lightGeo, new THREE.PointsMaterial({ color: isLight ? 0xb4702a : 0xffbf59, size: .032, transparent: true, opacity: isLight ? .58 : .95, sizeAttenuation: true })))
      const pulseGroup = new THREE.Group(); globe.add(pulseGroup)
      const hubMeshes: Array<{ mesh: THREE.Mesh; name: string; base: THREE.Vector3; phase: number }> = []
      Object.entries(hubs).forEach(([name, [lon, lat]], index) => { const base = vectorFor(lon, lat, 1.188); const mesh = new THREE.Mesh(new THREE.SphereGeometry(name === '上海' || name === '深圳' || name === '北京' ? .027 : .018, 12, 10), new THREE.MeshBasicMaterial({ color: isLight ? 0x205f87 : 0x55c9ff })); mesh.position.copy(base); mesh.userData.hub = name; pulseGroup.add(mesh); hubMeshes.push({ mesh, name, base, phase: index * .7 }) })
      const routeGroup = new THREE.Group(); globe.add(routeGroup); const moving: Array<{ mesh: THREE.Mesh; start: THREE.Vector3; control: THREE.Vector3; end: THREE.Vector3; phase: number }> = []; const routeObjects: Record<string, THREE.Object3D[]> = {}
      for (const route of routes) { const startCoord = hubs[route.from]; const endCoord = hubs[route.to]; if (!startCoord || !endCoord) continue; const start = vectorFor(startCoord[0], startCoord[1], 1.194); const end = vectorFor(endCoord[0], endCoord[1], 1.194); const control = start.clone().add(end).normalize().multiplyScalar(1.48); const curve = new THREE.QuadraticBezierCurve3(start, control, end); const points = curve.getPoints(44); const geometry = new THREE.BufferGeometry().setFromPoints(points); const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: isLight ? 0x3c83aa : 0x3189d8, transparent: true, opacity: route.id === routeRef.current ? .95 : .36 })); line.userData.route = route.id; routeGroup.add(line); routeObjects[route.id] = [line]; const dot = new THREE.Mesh(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: isLight ? 0x28678d : 0x83e6ff })); routeGroup.add(dot); moving.push({ mesh: dot, start, control, end, phase: moving.length * .12 }) }
      const starGeo = new THREE.BufferGeometry(); const starPoints: THREE.Vector3[] = []; for (let i=0;i<320;i++){const z=random()*2-1, a=random()*Math.PI*2, r=2.7+random()*3, q=Math.sqrt(1-z*z);starPoints.push(new THREE.Vector3(r*q*Math.cos(a),r*q*Math.sin(a),r*z))} starGeo.setFromPoints(starPoints); scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:isLight?0x728ca3:0x92b7e5,size:.008,transparent:true,opacity:isLight?.28:.52})))
      const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2(); const onClick = (event: PointerEvent) => { const rect=renderer!.domElement.getBoundingClientRect();pointer.x=(event.clientX-rect.left)/rect.width*2-1;pointer.y=-(event.clientY-rect.top)/rect.height*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(hubMeshes.map(item=>item.mesh));if(hits[0])hubClick.current(hits[0].object.userData.hub as string) }; renderer.domElement.addEventListener('click',onClick)
      let dragging = false; let lastX = 0; let lastY = 0; const down=(e:PointerEvent)=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer!.domElement.setPointerCapture(e.pointerId)};const move=(e:PointerEvent)=>{if(!dragging)return;globe.rotation.y+=(e.clientX-lastX)*.006;globe.rotation.x=Math.max(-.45,Math.min(.45,globe.rotation.x+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY};const up=()=>{dragging=false};renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',up)
      const resize=()=>{if(!renderer||!element.clientWidth||!element.clientHeight)return;camera.aspect=element.clientWidth/element.clientHeight;camera.updateProjectionMatrix();renderer.setSize(element.clientWidth,element.clientHeight)}; observer=new ResizeObserver(resize);observer.observe(element)
      const smooth=THREE.MathUtils.damp; let targetLongitude: number | null = null; let targetLatitude: number | null = null; let appliedFocus = ''
      const animate=(time:number)=>{frame=requestAnimationFrame(animate);if(document.hidden)return;const now=time*.001;for(const item of hubMeshes){const pulseScale=1+Math.sin(now*2.6+item.phase)*.24;item.mesh.scale.setScalar(pulseScale)}for(const item of moving){const t=(now*.09+item.phase)%1;item.mesh.position.copy(item.start.clone().multiplyScalar((1-t)*(1-t)).add(item.control.clone().multiplyScalar(2*(1-t)*t)).add(item.end.clone().multiplyScalar(t*t)))}if(focusRef.current && focusRef.current !== appliedFocus){const coords=hubs[focusRef.current];if(coords){targetLongitude=-coords[0]*rad;targetLatitude=coords[1]*rad;appliedFocus=focusRef.current}}if(targetLongitude!==null){globe.rotation.y=smooth(globe.rotation.y,targetLongitude,.95,1/60);globe.rotation.x=smooth(globe.rotation.x,targetLatitude??0,.95,1/60)}else if(!dragging){globe.rotation.y+=.00038}for(const [id,objects] of Object.entries(routeObjects)){for(const obj of objects){const mat=(obj as THREE.Line).material as THREE.LineBasicMaterial;if(mat?.isLineBasicMaterial)mat.opacity=id===routeRef.current ? .95 : .24}}renderer!.render(scene,camera)}
      visibility=()=>{if(document.hidden)cancelAnimationFrame(frame);else if(initialized)animate(performance.now())};document.addEventListener('visibilitychange',visibility);initialized=true;animate(performance.now())
      element.dataset.ready='true';
      teardown=()=>{renderer?.domElement.removeEventListener('click',onClick);renderer?.domElement.removeEventListener('pointerdown',down);renderer?.domElement.removeEventListener('pointermove',move);renderer?.domElement.removeEventListener('pointerup',up);renderer?.domElement.removeEventListener('pointercancel',up);observer?.disconnect();if(visibility)document.removeEventListener('visibilitychange',visibility);cancelAnimationFrame(frame);scene.traverse(o=>{if(o instanceof THREE.Mesh||o instanceof THREE.Points||o instanceof THREE.Line){o.geometry.dispose();const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}});renderer?.dispose();renderer?.domElement.remove();renderer=undefined}
    }, 420)
    return ()=>{dead=true;window.clearTimeout(timer);teardown?.();observer?.disconnect();cancelAnimationFrame(frame);renderer?.dispose();renderer?.domElement.remove()}
  }, [theme])
  return <div className={`earth-host earth-${theme}`} ref={host} aria-label="可拖动旋转的全球贸易网络地球"><div className="earth-latitude"/><div className="earth-sheen"/><div className="earth-overlay"><span className="earth-chip">◉ &nbsp; GLOBAL TRADE NETWORK</span><span className="earth-chip earth-live">LIVE · 17 HUBS</span></div><div className="earth-label earth-city-a">上海 <i/></div><div className="earth-label earth-city-b">新加坡 <i/></div><div className="earth-label earth-city-c">鹿特丹 <i/></div><div className="earth-legend"><i/> 国际干线 <b/> 运营枢纽</div><div className="earth-hint">拖动旋转 · 点击枢纽下钻</div></div>
}
