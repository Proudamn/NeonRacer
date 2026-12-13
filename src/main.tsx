import React,{useCallback,useEffect,useRef,useState} from 'react';
import{createRoot}from'react-dom/client';
import{Canvas,useFrame}from'@react-three/fiber';
import{Text}from'@react-three/drei';
import{Bloom,EffectComposer,Vignette}from'@react-three/postprocessing';
import * as THREE from'three';
import{DEFAULT,makeQuestion,type Settings,type Question,type Operation}from'./math';
import './style.css';

type Score={points:number,correct:number,limit:number,date:string};
const load=<T,>(key:string,fallback:T):T=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}};
const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v));
const TRACK=390;
function Palm({z,side}:{z:number,side:number}){
 const leaves=Array.from({length:7},(_,i)=>i);
 return <group position={[side*10.2,0,z]}><mesh position={[0,2.4,0]} rotation={[0,0,-side*.14]} castShadow><cylinderGeometry args={[.22,.38,4.8,7]}/><meshStandardMaterial color="#9b5362" roughness={.95}/></mesh><group position={[side*.35,4.7,0]}>{leaves.map(i=><mesh key={i} rotation={[0,i*Math.PI*2/7,.42]} position={[Math.sin(i*Math.PI*2/7)*1.15,-.25,Math.cos(i*Math.PI*2/7)*1.15]} castShadow><boxGeometry args={[.35,.08,3.4]}/><meshStandardMaterial color={i%2?'#0d9a79':'#18c09a'} roughness={.8} side={THREE.DoubleSide}/></mesh>)}</group></group>
}
function SportsCar({x,steer,turbo}:{x:number,steer:number,turbo:boolean}){
 const group=useRef<THREE.Group>(null);const wheels=useRef<THREE.Group[]>([]);
 useFrame((_,dt)=>{if(group.current){group.current.rotation.z=THREE.MathUtils.damp(group.current.rotation.z,-steer*.085,5,dt);group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,-steer*.11,5,dt)}wheels.current.forEach(w=>{if(w)w.rotation.x-=dt*14})});
 return <group ref={group} position={[x,.56,5]} scale={1.04}>
 <mesh castShadow position={[0,.36,0]}><boxGeometry args={[2.6,.6,4.65]}/><meshPhysicalMaterial color="#f51b64" metalness={.65} roughness={.23} clearcoat={1} clearcoatRoughness={.12}/></mesh>
 <mesh castShadow position={[0,.67,-.25]}><boxGeometry args={[2.34,.26,3.3]}/><meshPhysicalMaterial color="#ff4380" metalness={.7} roughness={.18} clearcoat={1}/></mesh>
 <mesh castShadow position={[0,1.05,-.55]}><boxGeometry args={[1.95,.7,2.25]}/><meshPhysicalMaterial color="#142849" metalness={.35} roughness={.1} transparent opacity={.94}/></mesh>
 <mesh castShadow position={[0,1.43,-.55]}><boxGeometry args={[1.85,.12,2.05]}/><meshPhysicalMaterial color="#fa4a82" metalness={.55} roughness={.22}/></mesh>
 <mesh position={[0,.72,-1.8]}><boxGeometry args={[.28,.04,1.1]}/><meshStandardMaterial color="#ffe76d" emissive="#ffb52b" emissiveIntensity={.55}/></mesh>
 {[-1,1].flatMap(side=>[-1.48,1.43].map((z,i)=><group key={`${side}-${i}`} ref={el=>{if(el)wheels.current[(side+1)+(i*2)]=el}} position={[side*1.36,.06,z]} rotation={[0,0,Math.PI/2]}><mesh castShadow><cylinderGeometry args={[.58,.58,.38,16]}/><meshStandardMaterial color="#111322" roughness={.9}/></mesh><mesh position={[0,.205,0]}><cylinderGeometry args={[.32,.32,.02,12]}/><meshStandardMaterial color="#d5c6e4" metalness={.9} roughness={.25}/></mesh></group>))}
 <mesh castShadow position={[0,1.23,1.94]}><boxGeometry args={[3.1,.15,.5]}/><meshPhysicalMaterial color="#1a1239" metalness={.65} roughness={.2}/></mesh>
 {[-1,1].map(side=><mesh key={side} position={[side*.97,.96,1.9]}><boxGeometry args={[.15,.6,.12]}/><meshStandardMaterial color="#211332"/></mesh>)}
 {[-1,1].map(side=><mesh key={`tail${side}`} position={[side*.9,.47,2.35]}><boxGeometry args={[.65,.18,.08]}/><meshStandardMaterial color="#ff2559" emissive="#ff113e" emissiveIntensity={2}/></mesh>)}
 <mesh position={[0,-.36,0]}><boxGeometry args={[2.2,.04,4.2]}/><meshBasicMaterial color={turbo?'#ffae28':'#ff1d9d'} transparent opacity={.55}/></mesh>
 {turbo&&<mesh position={[0,-.05,2.8]} rotation={[Math.PI/2,0,0]}><coneGeometry args={[.35,2.2,9]}/><meshBasicMaterial color="#ffc04d" transparent opacity={.8}/></mesh>}
 </group>
}
function Gate({z,question}:{z:number,question:Question}){
 return <group position={[0,0,z]}>{question.options.map((n,i)=><group key={`${n}-${i}`} position={[(i-1)*3.35,0,0]}>
 <mesh position={[0,3.25,0]}><boxGeometry args={[3.08,.3,.35]}/><meshStandardMaterial color="#ffb94a" emissive="#ff6c25" emissiveIntensity={1.8}/></mesh>
 {[-1,1].map(side=><mesh key={side} position={[side*1.52,1.72,0]}><boxGeometry args={[.22,3.35,.28]}/><meshStandardMaterial color="#ff6bbf" emissive="#ff238f" emissiveIntensity={1.8}/></mesh>)}
 <mesh position={[0,2.6,-.06]}><planeGeometry args={[2.65,1.05]}/><meshBasicMaterial color="#21104c" transparent opacity={.94}/></mesh>
 <Text position={[0,2.6,.05]} fontSize={.79} color="#fff5a5" anchorX="center" anchorY="middle" outlineWidth={.035} outlineColor="#402054">{String(n)}</Text>
 </group>)}</group>
}
function Scene({running,carX,steer,turbo,progress,question,gateZ}:{running:boolean,carX:number,steer:number,turbo:boolean,progress:number,question:Question|null,gateZ:number}){
 const roadMarks=Array.from({length:30},(_,i)=>i);
 const palms=Array.from({length:18},(_,i)=>i);
 const cameraTarget=useRef(new THREE.Vector3());
 useFrame(({camera},dt)=>{const desiredX=carX*.5;cameraTarget.current.set(desiredX,4.7,turbo?13.6:12.4);camera.position.lerp(cameraTarget.current,Math.min(1,dt*2.5));camera.lookAt(carX*.2,1,-19)});
 const offset=(progress*.35)%TRACK;
 return <><color attach="background" args={['#201039']}/><fog attach="fog" args={['#7e3b78',42,170]}/><ambientLight intensity={1.55} color="#c2b0ff"/><hemisphereLight args={['#ffb8b8','#29235a',2.2]}/><directionalLight position={[-20,28,-30]} intensity={3.2} color="#ffb67c" castShadow shadow-mapSize={[1024,1024]}/>
 <mesh position={[0,-.45,-60]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[350,450]}/><meshStandardMaterial color="#48234f" roughness={1}/></mesh>
 <mesh position={[0,-.31,-60]} rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[12.6,420]}/><meshStandardMaterial color="#28243b" metalness={.12} roughness={.86}/></mesh>
 {[-1,1].map(side=><mesh key={side} position={[side*6.25,-.26,-60]}><boxGeometry args={[.28,.12,420]}/><meshStandardMaterial color="#ff9635" emissive="#ff4a19" emissiveIntensity={1.5}/></mesh>)}
 {roadMarks.map(i=><group key={i} position={[0,0,8-((i*13+offset)%390)]}>{[-1,1].map(side=><mesh key={side} position={[side*2.12,-.28,0]}><boxGeometry args={[.14,.025,5.4]}/><meshBasicMaterial color="#ffe6cc"/></mesh>)}</group>)}
 {palms.map(i=><group key={i} position={[0,0,8-((i*22+offset)%396)]}><Palm z={0} side={-1}/><Palm z={-5} side={1}/></group>)}
 <mesh position={[0,25,-180]}><sphereGeometry args={[24,40,20]}/><meshBasicMaterial color="#ffad5c" fog={false}/></mesh>
 {Array.from({length:7},(_,i)=><mesh key={i} position={[0,16+i*2.7,-155]}><boxGeometry args={[48,.35,.2]}/><meshBasicMaterial color="#a64980" fog={false}/></mesh>)}
 <mesh position={[-45,5,-130]} rotation={[0,.25,0]}><coneGeometry args={[35,24,4]}/><meshStandardMaterial color="#49325d" flatShading/></mesh>
 <mesh position={[42,7,-155]} rotation={[0,.4,0]}><coneGeometry args={[40,30,4]}/><meshStandardMaterial color="#573264" flatShading/></mesh>
 <SportsCar x={carX} steer={steer} turbo={turbo}/>
 {running&&question&&<Gate z={gateZ} question={question}/>}
 <EffectComposer multisampling={0}><Bloom intensity={.65} luminanceThreshold={.65} mipmapBlur/><Vignette eskil={false} offset={.2} darkness={.5}/></EffectComposer>
 </>
}
function App(){
 const [screen,setScreen]=useState<'home'|'setup'|'scores'|'playing'|'finish'>('home');
 const [settings,setSettings]=useState<Settings>(()=>load('ntr2-settings',DEFAULT));
 const [scores,setScores]=useState<Score[]>(()=>load('ntr2-scores',[]));
 const [state,setState]=useState({x:0,steer:0,speed:0,progress:0,points:0,correct:0,wrong:0,health:3,gateZ:-110,question:null as Question|null,feedback:'',turbo:false});
 const sim=useRef(state),keys=useRef<Record<string,boolean>>({}),settingsRef=useRef(settings),active=useRef(false),gateCooldown=useRef(0),lastFrame=useRef(0),music=useRef<HTMLAudioElement>(null),muted=useRef(false),[musicOn,setMusicOn]=useState(true);
 useEffect(()=>{settingsRef.current=settings},[settings]);
 const stop=useCallback(()=>{active.current=false;music.current?.pause();if(music.current)music.current.currentTime=0},[]);
 const finish=useCallback(()=>{stop();const s=sim.current;const entry:Score={points:Math.floor(s.points),correct:s.correct,limit:settingsRef.current.limit,date:new Date().toLocaleDateString('nl-NL')};setScores(prev=>{const next=[...prev,entry].sort((a,b)=>b.points-a.points).slice(0,10);try{localStorage.setItem('ntr2-scores',JSON.stringify(next))}catch{}return next});setScreen('finish')},[stop]);
 const start=useCallback(()=>{if(!settingsRef.current.ops.length){setScreen('setup');return}const initial={x:0,steer:0,speed:0,progress:0,points:0,correct:0,wrong:0,health:3,gateZ:-110,question:makeQuestion(settingsRef.current),feedback:'',turbo:false};sim.current=initial;setState(initial);gateCooldown.current=0;active.current=true;setScreen('playing');if(music.current&&!muted.current){music.current.volume=.38;music.current.play().catch(()=>{})}},[]);
 useEffect(()=>{const down=(e:KeyboardEvent)=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();keys.current[e.code]=true;if(e.code==='Escape'&&active.current){stop();setScreen('home')}};const up=(e:KeyboardEvent)=>{keys.current[e.code]=false};const blur=()=>{keys.current={}};window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur)}},[stop]);
 useEffect(()=>{let raf=0;const tick=(t:number)=>{const dt=Math.min(.04,(t-(lastFrame.current||t))/1000);lastFrame.current=t;if(active.current){const s=sim.current,k=keys.current;const gas=k.ArrowUp||k.KeyW||k.Space,brake=k.ArrowDown||k.KeyS,turbo=!!k.Space&&s.speed>35,steer=Number(!!(k.ArrowRight||k.KeyD))-Number(!!(k.ArrowLeft||k.KeyA));const speed=clamp(s.speed+(gas?(turbo?125:85):-36)*dt-(brake?180*dt:0),0,turbo?300:220);const x=clamp(s.x+steer*dt*(1.7+speed/110),-4.35,4.35);const travel=speed*dt*.23;let next={...s,x,steer,speed,progress:s.progress+travel,points:s.points+speed*dt*.25,turbo,feedback:s.feedback};let z=s.gateZ+travel;if(s.question&&z>=5){const lane=x< -1.25?0:x>1.25?2:1;const answer=s.question.options[lane];if(answer===s.question.answer){next.correct++;next.points+=250;next.speed=Math.min(300,next.speed+55);next.feedback='✅ GOED! +250 · BOOST'}else{next.wrong++;next.speed*=.55;next.health--;next.feedback=`❌ ${answer} FOUT · ${s.question.answer} GOED`}next.question=null;gateCooldown.current=1.8;z=-130;if(next.health<=0){sim.current=next;setState(next);finish();raf=requestAnimationFrame(tick);return}}if(!next.question){gateCooldown.current-=dt;if(gateCooldown.current<=0){next.question=makeQuestion(settingsRef.current);z=-130;next.feedback=''}}next.gateZ=z;sim.current=next;setState(next)}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[finish]);
 const toggle=(op:Operation)=>setSettings(prev=>({...prev,ops:prev.ops.includes(op)?prev.ops.filter(o=>o!==op):[...prev.ops,op]}));
 const touch=(key:string)=>(e:React.PointerEvent<HTMLButtonElement>)=>{e.preventDefault();keys.current[key]=true;e.currentTarget.setPointerCapture(e.pointerId)};
 return <><Canvas shadows camera={{position:[0,4.7,12.4],fov:64,near:.1,far:500}} dpr={[1,1.7]} gl={{antialias:true,powerPreference:'high-performance'}}><Scene running={screen==='playing'} carX={state.x} steer={state.steer} turbo={state.turbo} progress={state.progress} question={state.question} gateZ={state.gateZ}/></Canvas>
 <audio ref={music} src="/audio/synthwave.wav" loop preload="auto"/>
 {screen==='playing'&&<><div className="hud"><div>🏁 {Math.floor(state.progress)} m<br/>⭐ {Math.floor(state.points)}<br/>✅ {state.correct} ❌ {state.wrong}</div><div>❤️ {state.health}<br/>⚡ {Math.floor(state.speed)} km/u</div></div><div className="question">{state.question?.text}</div><div className="feedback">{state.feedback}</div><button className="pause" onClick={()=>{stop();setScreen('home')}}>⏸ MENU</button><div className="touch"><div><button onPointerDown={touch('ArrowLeft')} onPointerUp={()=>keys.current.ArrowLeft=false} onPointerCancel={()=>keys.current.ArrowLeft=false}>◀</button><button onPointerDown={touch('ArrowRight')} onPointerUp={()=>keys.current.ArrowRight=false} onPointerCancel={()=>keys.current.ArrowRight=false}>▶</button></div><div><button onPointerDown={touch('ArrowDown')} onPointerUp={()=>keys.current.ArrowDown=false} onPointerCancel={()=>keys.current.ArrowDown=false}>▾</button><button onPointerDown={touch('ArrowUp')} onPointerUp={()=>keys.current.ArrowUp=false} onPointerCancel={()=>keys.current.ArrowUp=false}>▲</button><button onPointerDown={touch('Space')} onPointerUp={()=>keys.current.Space=false} onPointerCancel={()=>keys.current.Space=false}>⚡</button></div></div></>}
 {screen!=='playing'&&<div className="menu"><div className="panel">{screen==='home'&&<><div className="eyebrow">SYNTHWAVE MATH RACER</div><h1>NEON<br/>TURBO RUN <span>2.0</span></h1><p className="tagline">HOT-ROD ARCADE × TROPICAL OUTRUN</p><button onClick={start}>🏁 NEW GAME</button><button onClick={()=>setScreen('scores')}>🏆 HIGH SCORES</button><button onClick={()=>setScreen('setup')}>⚙️ SETUP</button><p className="hint">W / ↑ gas · A/D / ←→ sturen · Spatie turbo</p></>}
 {screen==='setup'&&<><h2>⚙️ SETUP</h2><p>Kies welke sommen je wilt oefenen.</p><div className="choices">{([['+','Optellen +'],['-','Aftrekken −'],['*','Vermenigvuldigen ×'],['/','Delen ÷']] as [Operation,string][]).map(([op,label])=><label key={op}><input type="checkbox" checked={settings.ops.includes(op)} onChange={()=>toggle(op)}/>{label}</label>)}</div><label className="limit">Rekenen tot <select value={settings.limit} onChange={e=>setSettings(s=>({...s,limit:Number(e.target.value)}))}>{[10,20,30,50,100,200,500,1000].map(n=><option key={n}>{n}</option>)}</select></label>{!settings.ops.length&&<p className="error">Selecteer minimaal één bewerking.</p>}<button disabled={!settings.ops.length} onClick={()=>{try{localStorage.setItem('ntr2-settings',JSON.stringify(settings))}catch{}setScreen('home')}}>💾 OPSLAAN</button><button className="secondary" onClick={()=>setScreen('home')}>◀ TERUG</button></>}
 {screen==='scores'&&<><h2>🏆 HIGH SCORES</h2>{scores.length?scores.map((s,i)=><p className="score-row" key={i}>{i+1}. {s.points} punten · {s.correct} goed · tot {s.limit} · {s.date}</p>):<p>Nog geen scores. Start een race!</p>}<button className="secondary" onClick={()=>setScreen('home')}>◀ TERUG</button></>}
 {screen==='finish'&&<><h2>🏁 GAME OVER</h2><p className="tagline">{Math.floor(state.points)} punten · {state.correct} goed · {state.wrong} fout</p><button onClick={start}>🔄 NEW GAME</button><button className="secondary" onClick={()=>setScreen('home')}>◀ HOOFDMENU</button></>}
 </div></div>}
 <button className="sound" onClick={()=>{muted.current=!muted.current;setMusicOn(!muted.current);if(muted.current)music.current?.pause();else if(active.current)music.current?.play().catch(()=>{})}}>{musicOn?'🔊':'🔇'}</button>
 </>}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
