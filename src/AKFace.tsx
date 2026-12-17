import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function AKFace() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [robot, setRobot] = useState(false);
  const modeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const violet = 0x9a1cff, lime = 0xc6ff00;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    host.appendChild(renderer.domElement);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 0.95);
    key.position.set(2, 3, 4); scene.add(key);
    const rimV = new THREE.PointLight(violet, 2.6, 14);
    rimV.position.set(-3, 1, -1); scene.add(rimV);
    const rimL = new THREE.PointLight(lime, 1.4, 14);
    rimL.position.set(3, -1, 2); scene.add(rimL);

    const skin = new THREE.MeshStandardMaterial({ color: 0xe6ff7a, flatShading: true, roughness: 0.7 });
    const black = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, flatShading: true, roughness: 0.55 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x121212, flatShading: true, metalness: 0.85, roughness: 0.3 });
    const violetBasic = new THREE.MeshBasicMaterial({ color: violet });
    const limeBasic = new THREE.MeshBasicMaterial({ color: lime });
    const root = new THREE.Group(); scene.add(root);
    const human = new THREE.Group(), robotHead = new THREE.Group();
    root.add(human, robotHead); robotHead.visible = false;

    const box = (w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      mesh.position.set(x,y,z); return mesh;
    };
    const edges = (mesh:THREE.Mesh,color:number) => {
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry),new THREE.LineBasicMaterial({color})));
      return mesh;
    };
    const shoulders = edges(box(2.7,.75,1.2,black,0,-1.95,0),violet); root.add(shoulders);

    const headGeometry = new THREE.SphereGeometry(1,22,16);
    const positions = headGeometry.attributes.position;
    for(let i=0;i<positions.count;i++){
      let x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i);
      if(y<0){const k=1+y*.38;x*=k;z*=k;y*=1.12;}
      positions.setXYZ(i,x*.92,y*1.1,z*.88);
    }
    headGeometry.computeVertexNormals();
    human.add(new THREE.Mesh(headGeometry,skin));
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(.34,.4,.7,8),skin);
    neck.position.y=-1.25; human.add(neck);
    const cap = new THREE.Group(); cap.rotation.x=-.08; human.add(cap);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(.99,20,12,0,Math.PI*2,0,1),black);
    dome.scale.set(1.04,1.2,1.04); cap.add(dome);

    const spike=(direction:THREE.Vector3,h:number,r:number)=>{
      const mesh=new THREE.Mesh(new THREE.ConeGeometry(r,h,4),black);
      mesh.position.copy(direction).multiplyScalar(.9).multiply(new THREE.Vector3(.95,1.1,.9));
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.clone().normalize());
      human.add(mesh);
    };
    [[-1,-.1,.15],[1,-.1,.15],[-.9,-.25,-.2],[.9,-.25,-.2],[-.5,-.2,-1],[.5,-.2,-1],[0,-.3,-1],[-1,-.45,.3],[1,-.45,.3]].forEach((a,i)=>spike(new THREE.Vector3(a[0],a[1],a[2]),.45+(i%3)*.12,.15));
    const capViolet = new THREE.MeshStandardMaterial({color:violet,flatShading:true,roughness:.5});
    const brim=edges(new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,.07,24,1,false,-Math.PI/2,Math.PI),capViolet),0);
    brim.scale.set(1,1,1.5);brim.position.set(0,.64,0);brim.rotation.x=.12;cap.add(brim);
    const band=new THREE.Mesh(new THREE.TorusGeometry(.9,.035,6,28),limeBasic);
    band.rotation.x=Math.PI/2;band.position.y=.66;cap.add(band);
    const capButton=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),limeBasic);
    capButton.position.y=1.2;cap.add(capButton);
    const logo=box(.3,.1,.04,limeBasic,0,.88,.8);logo.rotation.x=-.6;cap.add(logo);

    const lens=(cx:number)=>{
      const group=new THREE.Group(),w=.62,h=.42;
      [[0,h/2,w,.07],[0,-h/2,w,.07],[-w/2,0,.07,h],[w/2,0,.07,h]].forEach(a=>group.add(box(a[2],a[3],.09,black,a[0],a[1],0)));
      const pane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:violet,transparent:true,opacity:.28}));
      pane.position.z=.01;group.add(pane);group.position.set(cx,.12,.93);return group;
    };
    human.add(lens(-.38),lens(.38),box(.16,.07,.09,black,0,.2,.93));
    human.add(box(.06,.06,.75,black,-.76,.22,.58),box(.06,.06,.75,black,.76,.22,.58));
    const browL=box(.55,.07,.07,black,-.38,.47,.88),browR=box(.55,.07,.07,black,.38,.47,.88);
    browL.rotation.z=-.14;browR.rotation.z=.14;human.add(browL,browR);
    const eyes:THREE.Group[]=[];
    [-.38,.38].forEach(ex=>{
      const group=new THREE.Group();group.position.set(ex,.12,.84);
      const sclera=new THREE.Mesh(new THREE.SphereGeometry(.16,12,10),new THREE.MeshBasicMaterial({color:0xffffff}));
      sclera.scale.set(1.25,.8,.4);group.add(sclera);
      const iris=new THREE.Group();iris.position.z=.05;
      const pupil=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),new THREE.MeshBasicMaterial({color:0x6e00d6}));
      pupil.scale.set(1,1.1,.4);iris.add(pupil);
      const center=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:0}));
      center.scale.z=.4;center.position.z=.03;iris.add(center);
      const glint=new THREE.Mesh(new THREE.SphereGeometry(.028,8,6),limeBasic);
      glint.position.set(-.04,.04,.05);iris.add(glint);
      group.add(iris);group.userData.iris=iris;human.add(group);eyes.push(group);
    });
    const nose=new THREE.Mesh(new THREE.ConeGeometry(.07,.22,4),skin);
    nose.position.set(0,-.1,.9);nose.rotation.x=1.2;human.add(nose);
    const mouth=box(.42,.05,.05,black,.03,-.55,.7);mouth.rotation.z=.12;human.add(mouth);
    const mouthCorner=box(.12,.05,.05,black,.26,-.5,.7);mouthCorner.rotation.z=.7;human.add(mouthCorner);

    const robotBox=edges(new THREE.Mesh(new THREE.BoxGeometry(1.5,1.7,1.35),metal),violet);robotHead.add(robotBox);
    const jaw=edges(new THREE.Mesh(new THREE.BoxGeometry(1.05,.38,1.1),metal),violet);jaw.position.y=-1.03;robotHead.add(jaw);
    const robotNeck=new THREE.Mesh(new THREE.CylinderGeometry(.3,.36,.6,6),metal);robotNeck.position.y=-1.4;robotHead.add(robotNeck);
    robotHead.add(box(1.38,.42,.1,violetBasic,0,.12,.7));
    const scan=box(.08,.46,.12,limeBasic,0,.12,.71);robotHead.add(scan);
    [-.82,.82].forEach(ex=>{const ear=edges(new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.2,10),metal),lime);ear.rotation.z=Math.PI/2;ear.position.set(ex,.05,0);robotHead.add(ear);});
    for(let q=0;q<3;q++)robotHead.add(box(1-q*.25,.05,.05,limeBasic,0,.62+q*.1,.7));
    for(let q=0;q<5;q++)robotHead.add(box(.05,.25,.05,limeBasic,-.3+q*.15,-.58,.68));
    const antenna=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.6,6),metal);antenna.position.y=1.15;robotHead.add(antenna);
    const beacon=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),limeBasic);beacon.position.y=1.5;robotHead.add(beacon);
    [-1,0,1].forEach(n=>{const fin=edges(new THREE.Mesh(new THREE.BoxGeometry(.12,.6,.6),metal),violet);fin.position.set(n*.45,.95,-.3);fin.rotation.x=-.5;fin.rotation.z=-n*.25;robotHead.add(fin);});

    const ring=new THREE.Mesh(new THREE.TorusGeometry(2.1,.018,8,120),new THREE.MeshBasicMaterial({color:0}));
    ring.rotation.x=1.25;root.add(ring);
    const orb=new THREE.Mesh(new THREE.OctahedronGeometry(.1),violetBasic);
    const orb2=new THREE.Mesh(new THREE.OctahedronGeometry(.07),limeBasic);root.add(orb,orb2);
    ring.visible=orb.visible=orb2.visible=false;

    let mx=0,my=0,glitchTime=0,flipped=false,lastTap=0,blinkTime=2,blink=0,frame=0;
    let isRobot=false;
    const modeChange=(value:boolean)=>{isRobot=value;if(modeRef.current)modeRef.current.textContent=value?"ROBOT":"HUMAN";human.visible=!value;robotHead.visible=value;ring.visible=orb.visible=orb2.visible=value;document.body.classList.toggle("ak-robot",value);rimV.intensity=value?4:2.6;root.scale.setScalar(1.3);};
    const trigger=()=>{if(glitchTime>0)return;glitchTime=.75;flipped=false;host.classList.add("is-glitch");};
    const pointerMove=(event:PointerEvent)=>{const rect=host.getBoundingClientRect();mx=((event.clientX-rect.left)/rect.width)*2-1;my=((event.clientY-rect.top)/rect.height)*2-1;};
    let lastClick=0;
    const click=(event:PointerEvent)=>{const now=performance.now();if(now-lastClick<340)trigger();lastClick=now;};
    const resize=()=>{const w=host.clientWidth||1,h=host.clientHeight||1;renderer.setSize(w,h);camera.aspect=w/h;camera.position.set(0,0,Math.max(6,3.5/(.6887*camera.aspect)));camera.updateProjectionMatrix();};
    host.addEventListener("pointermove",pointerMove);host.addEventListener("pointerdown",click);
    const observer=new ResizeObserver(resize);observer.observe(host);resize();
    const clock=new THREE.Clock();
    const animate=()=>{
      frame=requestAnimationFrame(animate);
      const dt=clock.getDelta(),t=clock.elapsedTime;
      root.rotation.y+=(mx*.7-root.rotation.y)*.08;root.rotation.x+=(my*.4-root.rotation.x)*.08;
      root.position.y=-.1+Math.sin(t*1.4)*.06;
      if(glitchTime>0){
        glitchTime-=dt;root.position.x=(Math.random()-.5)*.18;
        if(glitchTime<.38&&!flipped){flipped=true;modeChange(!isRobot);}
        if(glitchTime<=0){root.position.x=0;host.classList.remove("is-glitch");}
      }else root.scale.setScalar(root.scale.x+(1-root.scale.x)*.12);
      ring.rotation.z=t*.5;
      orb.position.set(Math.cos(t*1.3)*2.1,Math.sin(t*1.3)*Math.sin(1.25)*-2.1,Math.sin(t*1.3)*Math.cos(1.25)*2.1);
      orb2.position.set(Math.cos(t*.8+3)*2.1,Math.sin(t*.8+3)*-1.99,Math.sin(t*.8+3)*.65);
      orb.rotation.y=orb2.rotation.x=t*2;
      blinkTime-=dt;if(blinkTime<0){blink=.12;blinkTime=2+Math.random()*3;}
      if(blink>0)blink-=dt;
      eyes.forEach(e=>{e.scale.y=blink>0?.12:1;e.userData.iris.position.x=mx*.04;e.userData.iris.position.y=-my*.03;});
      scan.position.x=Math.sin(t*2.2)*.6;beacon.scale.setScalar(1+Math.sin(t*6)*.25);
      renderer.render(scene,camera);
    };
    animate();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();
      host.removeEventListener("pointermove",pointerMove);host.removeEventListener("pointerdown",click);
      renderer.dispose();headGeometry.dispose();skin.dispose();black.dispose();metal.dispose();capViolet.dispose();
      host.removeChild(renderer.domElement);document.body.classList.remove("ak-robot");
    };
  }, []);

  const swap=()=>{const event=new PointerEvent("pointerdown",{bubbles:true});hostRef.current?.dispatchEvent(event);hostRef.current?.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true}));};
  return <div className="ak-face" ref={hostRef} aria-label="Interactive 3D character. Double-click to switch between human and robot.">
    <div className="ak-face-word" aria-hidden="true">AK</div>
    <div className="ak-face-top"><span>ASN / FACE.03</span><span>MODE: <span ref={modeRef}>{robot ? "ROBOT" : "HUMAN"}</span></span><button type="button" onClick={()=>{swap();setRobot(v=>!v);}}>SWAP</button></div>
    <div className="ak-face-hint"> <b>DOUBLE-CLICK THE FACE</b></div>
    <div className="ak-face-bottom" aria-hidden="true">AK // ACID // BRUTAL // 3D // GLITCH // ROBOT //&nbsp; AK // ACID // BRUTAL // 3D // GLITCH // ROBOT //</div>
    <style>{`
      .ak-face{position:absolute;inset:0;overflow:hidden;background:#c6ff00;color:#000;isolation:isolate;touch-action:manipulation;cursor:crosshair;transition:background .35s,color .35s}
      .ak-face canvas{position:absolute;inset:0;width:100%;height:100%;z-index:1;display:block}
      .ak-face-word{position:absolute;z-index:0;left:0;right:0;top:50%;transform:translateY(-52%);text-align:center;font-family:'Archivo Black',Impact,sans-serif;font-size:min(70vw,62vh);line-height:.8;letter-spacing:-.05em;pointer-events:none;user-select:none}
      .ak-face-top{position:absolute;z-index:3;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:#000;color:#c6ff00;font:700 9px 'Space Mono',monospace}
      .ak-face-top button{border:0;background:#9a1cff;color:#c6ff00;padding:5px 9px;font:inherit;cursor:pointer}
      .ak-face-hint{position:absolute;z-index:3;left:0;right:0;bottom:48px;text-align:center;font:700 9px 'Space Mono',monospace;pointer-events:none}
      .ak-face-hint b{background:#000;color:#c6ff00;padding:5px 9px;animation:akBlink 1.2s steps(2) infinite}
      .ak-face-bottom{position:absolute;z-index:3;left:0;right:0;bottom:0;overflow:hidden;white-space:nowrap;background:#000;color:#c6ff00;padding:10px 0;font:700 9px 'Space Mono',monospace;animation:akMarquee 18s linear infinite}
      .ak-face.is-glitch{animation:akGlitch .13s steps(2) infinite}
      .ak-face.is-glitch canvas{filter:hue-rotate(70deg) contrast(1.2)}
      .ak-robot .ak-face{background:#000;color:#c6ff00}
      .ak-robot .ak-face-word{color:#9a1cff}
      @keyframes akMarquee{to{transform:translateX(-8%)}}
      @keyframes akBlink{50%{opacity:.35}}
      @keyframes akGlitch{0%{transform:translate(3px,-2px)}50%{transform:translate(-4px,2px) skewX(3deg)}100%{transform:none}}
      @media(max-width:640px){.ak-face-word{font-size:min(76vw,42vh)}.ak-face-top{font-size:8px;padding:8px}.ak-face-hint{bottom:43px}.ak-face-bottom{font-size:7px;padding:8px 0}}
      @media(prefers-reduced-motion:reduce){.ak-face-hint b,.ak-face-bottom{animation:none}}
    `}</style>
  </div>;
}
