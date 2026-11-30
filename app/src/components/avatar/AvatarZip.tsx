import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Avatar Roblox-inspired, generated entirely at runtime with Three.js primitives.
 * No external 3D model or image assets required.
 *
 * npm install three
 * npm install -D @types/three
 */
export type AvatarMood = 'happy' | 'neutral' | 'focused';
export type AvatarAnimation = 'idle' | 'wave' | 'celebrate' | 'walk';

export interface Avatar3DProps {
  className?: string;
  style?: React.CSSProperties;
  width?: number | string;
  height?: number | string;
  background?: string;
  transparent?: boolean;
  mood?: AvatarMood;
  animation?: AvatarAnimation;
  /** Unlockable accessories */
  rewards?: {
    headphones?: boolean;
    glasses?: boolean;
    charm?: boolean;
    sword?: boolean;
    badge?: boolean;
    watch?: boolean;
  };
  /** Allow orbiting with mouse/touch; drag to rotate */
  interactive?: boolean;
  autoRotate?: boolean;
  /** Zoom (camera distance), from about 7 to 13 */
  cameraDistance?: number;
  /** Invoked when WebGL initialization fails */
  onError?: (error: Error) => void;
}

const DEFAULT_REWARDS = {
  headphones: true, glasses: true, charm: true,
  sword: true, badge: true, watch: true,
};

export default function Avatar3D({
  className, style, width = '100%', height = 560,
  background = '#272b36', transparent = false,
  mood = 'happy', animation = 'idle', rewards,
  interactive = true, autoRotate = false,
  cameraDistance = 9.4, onError,
}: Avatar3DProps) {
  const holder = useRef<HTMLDivElement>(null);
  const errorCallback = useRef(onError);
  errorCallback.current = onError;
  const rewardFlags = { ...DEFAULT_REWARDS, ...rewards };
  // String key keeps construction in sync when reward toggles change.
  const rewardKey = Object.entries(rewardFlags).map(([k, v]) => `${k}:${v}`).join('|');

  useEffect(() => {
    const host = holder.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: transparent, powerPreference: 'high-performance' });
    } catch (e) {
      errorCallback.current?.(e instanceof Error ? e : new Error(String(e)));
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    if (!transparent) scene.background = new THREE.Color(background);
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 2.85, cameraDistance);
    camera.lookAt(0, 2.47, 0);

    scene.add(new THREE.HemisphereLight('#ffffff', '#657087', 2.2));
    const key = new THREE.DirectionalLight('#fff3e8', 2.6);
    key.position.set(-3.5, 8, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 9, bottom: -6 });
    key.shadow.bias = -0.0002;
    scene.add(key);
    const rim = new THREE.DirectionalLight('#a4b9ff', 1.5);
    rim.position.set(4, 5, -4);
    scene.add(rim);

    const mat = (color: string, roughness = 0.72, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const skin = mat('#e9b78e');
    const skinShade = mat('#d99e72');
    const shirt = mat('#f0f1f4');
    const shirtShade = mat('#d9dce4');
    const black = mat('#111217', .48);
    const coal = mat('#242631', .6);
    const pants = mat('#16171d');
    const seams = mat('#30313b');
    const sole = mat('#f8f8fa');
    const silver = mat('#b8bcc6', 0.28, 0.55);
    const darkMetal = mat('#3c434e', 0.35, 0.6);
    const eyeMat = mat('#20212a');
    const warmPink = mat('#ee91ac');
    const yellow = mat('#f9c648');
    const hairShade = mat('#191c25', .47);
    const hairHighlight = mat('#303441', .5);

    const avatar = new THREE.Group();
    scene.add(avatar);
    // Root position is ground-level; character extends 0..5.1 units.
    const moving = new THREE.Group();
    avatar.add(moving);

    function mesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, material: THREE.Material,
      xyz: [number, number, number], rotation?: [number, number, number]) {
      const part = new THREE.Mesh(geo, material);
      part.position.set(...xyz);
      if (rotation) part.rotation.set(...rotation);
      part.castShadow = true;
      part.receiveShadow = true;
      parent.add(part);
      return part;
    }
    function box(parent: THREE.Object3D, sx: number, sy: number, sz: number,
      x: number, y: number, z: number, m: THREE.Material, bevel = 0.04) {
      // Rounded boxes built from a central box + scaled rounded corners via geometry transforms.
      // A regular beveled visual can be achieved without external helper dependencies.
      if (bevel <= 0) return mesh(parent, new THREE.BoxGeometry(sx, sy, sz), m, [x, y, z]);
      const shape = new THREE.Shape();
      const w = sx, h = sy, r = Math.min(bevel, sx / 3, sy / 3);
      shape.moveTo(-w/2+r,-h/2);
      shape.lineTo(w/2-r,-h/2); shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);
      shape.lineTo(w/2,h/2-r); shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);
      shape.lineTo(-w/2+r,h/2); shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);
      shape.lineTo(-w/2,-h/2+r); shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
      const geo = new THREE.ExtrudeGeometry(shape, { depth: sz - Math.min(bevel, sz/3)*2, bevelEnabled: true,
        bevelThickness: Math.min(bevel,sz/3), bevelSize: Math.min(bevel,sz/3), bevelSegments: 2, curveSegments: 3 });
      geo.translate(0, 0, -sz/2 + Math.min(bevel,sz/3));
      return mesh(parent, geo, m, [x, y, z]);
    }
    function sphere(parent: THREE.Object3D, rx: number, ry: number, rz: number,
      x: number, y: number, z: number, m: THREE.Material) {
      const p = mesh(parent, new THREE.SphereGeometry(1, 12, 9), m, [x,y,z]);
      p.scale.set(rx, ry, rz); return p;
    }
    function cylinder(parent: THREE.Object3D, rt: number, rb: number, h: number,
      x: number, y: number, z: number, m: THREE.Material, rot?: [number,number,number]) {
      return mesh(parent, new THREE.CylinderGeometry(rt, rb, h, 12), m, [x,y,z], rot);
    }
    function tube(parent: THREE.Object3D, points: THREE.Vector3[], radius: number, m: THREE.Material) {
      return mesh(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),
        Math.max(8, points.length * 5), radius, 6, false), m, [0,0,0]);
    }
    function line(parent: THREE.Object3D, coords: number[][], radius: number, m: THREE.Material) {
      tube(parent, coords.map(p=>new THREE.Vector3(p[0],p[1],p[2])),radius,m);
    }

    // Shoes, chunky block pants.
    const leftLegPivot = new THREE.Group();
    const rightLegPivot = new THREE.Group();
    leftLegPivot.position.set(-0.49, 2.19, 0);
    rightLegPivot.position.set(0.49, 2.19, 0);
    moving.add(leftLegPivot, rightLegPivot);
    for (const pivot of [leftLegPivot, rightLegPivot]) {
      box(pivot, .84, 1.66, .8, 0, -.84, 0, pants, .12);
      box(pivot, .9, .19, .85, 0, -1.42, 0, seams, .04);
      // Ruched pant hems
      for (let j=0;j<3;j++) box(pivot, .85+j*.018, .07, .85, 0, -1.35+j*.13, 0, coal,.02);
      box(pivot, 1.02, .39, 1.23, 0, -1.91, .17, black, .13);
      box(pivot, 1.07, .14, 1.34, 0, -2.08, .19, sole, .07);
      box(pivot, .87, .16, .26, 0, -1.85, .75, sole, .04);
      for (let i=0;i<3;i++) box(pivot,.56,.025,.045,0,-1.7-i*.08,.74,sole,.01);
      // Cargo pocket on outside of pants
      const isLeft = pivot === leftLegPivot;
      box(pivot,.18,.55,.59,isLeft?-.48:.48,-.66,.03,coal,.05);
      box(pivot,.22,.15,.62,isLeft?-.5:.5,-.47,.03,black,.03);
      box(pivot,.12,.07,.13,isLeft?-.62:.62,-.43,.1,silver,.015);
    }
    // Torso / collar / sleeves
    box(moving, 2.02, 1.53, .91,0, 3.07,0,shirt,.12);
    box(moving,1.97,.22,.93,0,2.37,0,pants,.035);
    box(moving,1.9,.13,.96,0,2.25,0,black,.018);
    box(moving,.32,.18,1.0,0,2.24,.035,silver,.025);
    box(moving,.23,.115,1.02,0,2.24,.05,black,.012);
    box(moving,.51,.18,.17,-.28,3.77,.42,shirtShade,.02).rotation.z = -.3;
    box(moving,.51,.18,.17,.28,3.77,.42,shirtShade,.02).rotation.z = .3;
    // Tie shape
    const tie = box(moving,.17,.61,.062,0,3.32,.535,black,.016);
    tie.rotation.z = 0;
    sphere(moving,.12,.12,.05,0,3.7,.55,black);
    box(moving,.23,.26,.05,0,2.98,.54,black,.016);
    // Harness, made from straps and buckles
    for (const s of [-1,1]) {
      const strap = box(moving,.17,1.56,.09,s*.57,3.1,.49,black,.025);
      strap.rotation.z = s * .065;
      box(moving,.2,.16,.12,s*.57,3.17,.555,silver,.015);
      box(moving,.105,.095,.125,s*.57,3.17,.57,black,.01);
    }
    // Arms pivot about upper sleeve, support swinging animation.
    const leftArm = new THREE.Group(); leftArm.position.set(-1.16,3.65,0);
    const rightArm = new THREE.Group(); rightArm.position.set(1.16,3.65,0);
    moving.add(leftArm,rightArm);
    for (const arm of [leftArm,rightArm]) {
      box(arm,.64,.65,.78,0,-.3,0,shirt,.085);
      box(arm,.66,.13,.8,0,-.65,0,shirtShade,.03);
      box(arm,.59,.8,.64,0,-1.14,0,skin,.09);
      box(arm,.61,.46,.68,0,-1.72,.015,skin,.12);
    }
    if (rewardFlags.watch) {
      box(leftArm,.64,.18,.73,0,-1.41,0,black,.04);
      box(leftArm,.42,.28,.1,0,-1.41,.38,darkMetal,.04);
      box(leftArm,.24,.2,.12,0,-1.41,.45,silver,.04);
    }

    // Neck & face: rounded Roblox-style proportions, clean facial plane.
    box(moving,.48,.3,.48,0,3.98,0,skinShade,.08);
    const head = new THREE.Group(); head.position.set(0,4.31,0);
    moving.add(head);
    box(head,1.39,1.18,1.12,0,.07,0,skin,.27);
    // Ears
    box(head,.14,.28,.24,-.72,.01,0,skin,.07);
    box(head,.14,.28,.24,.72,.01,0,skin,.07);
    // Eyes and face: drawn clearly in FRONT of the head, with no hair clipping.
    const eyes: THREE.Mesh[] = [];
    for (const side of [-1, 1]) {
      sphere(head, .155, .18, .028, side * .285, .092, .577, sole);
      const pupil = sphere(head, .073, .104, .029, side * .285, .08, .611, eyeMat);
      eyes.push(pupil);
      sphere(head, .024, .033, .009, side * .307 - .02, .126, .640, sole);
      // Brows above the glasses, not hidden by the hair.
      const brow = box(head, .26, .038, .022, side * .29, .345, .585, coal, .012);
      brow.rotation.z = side * -.09;
    }
    // Tiny nose and softly smiling mouth, always visible.
    sphere(head,.045,.045,.024,0,-.105,.591,skinShade);
    const mouth = box(head,.19,.028,.025,0,-.29,.595,eyeMat,.013);
    if (mood === 'happy') mouth.rotation.z = -.09;
    if (mood === 'focused') {
      mouth.scale.x = .7;
      for (const eye of eyes) eye.scale.y = .78;
    }
    if (rewardFlags.glasses) {
      // Slender rectangular frames in front of the eyes, not bulky cages.
      for (const side of [-1,1]) {
        const x = side * .295;
        const rim = mat('#191a20', .28, .15);
        box(head,.48,.036,.04,x,.268,.665,rim,.014);
        box(head,.48,.031,.04,x,-.065,.665,rim,.014);
        box(head,.035,.30,.041,x-.225,.101,.665,rim,.012);
        box(head,.035,.30,.041,x+.225,.101,.665,rim,.012);
      }
      box(head,.126,.028,.038,0,.13,.665,black,.011);
      for (const side of [-1,1]) box(head,.22,.033,.036,side*.675,.17,.39,black,.013);
    }

    // Soft stylised clumps rather than sharp cones. No strand cuts across
    // the eyes or glasses; the fringe stays near the top of the forehead.
    sphere(head,.735,.29,.61,0,.65,-.035,black);
    const lock = (x:number,y:number,z:number,sx:number,sy:number,sz:number,
      rz:number,rx:number,material:THREE.Material=black) => {
      const l = sphere(head,sx,sy,sz,x,y,z,material);
      l.rotation.z=rz;
      l.rotation.x=rx;
      return l;
    };
    // Crown in three staggered rows; overlapping rounded locks.
    for(let i=0;i<12;i++) {
      const theta=i*Math.PI*2/12;
      const x=Math.cos(theta)*.50;
      const z=Math.sin(theta)*.39-.04;
      lock(x,.82+(i%3)*.045,z,.22,.35,.21,Math.cos(theta)*-.45,
        Math.sin(theta)*.36,i%3===0?hairShade:black);
    }
    // Back layers add volume and are visible while rotating.
    for(let i=0;i<9;i++) {
      const x=(i-4)*.168;
      lock(x,.48-(i%2)*.055,-.49,.16,.34,.19,x*.39,-.23,
        i%3===0?hairHighlight:black);
    }
    // Controlled fringe: sits on the forehead, ABOVE the glasses frames.
    for(let i=0;i<7;i++) {
      const x=(i-3)*.185;
      lock(x,.52+Math.abs(i-3)*.035,.475,.17,.22,.17,-.32+(i-3)*.095,
        -.32,i%3===0?hairShade:black);
    }
    // Side locks frame the face without covering its features.
    for(const side of [-1,1]) {
      lock(side*.67,.44,.01,.19,.28,.2,-side*.31,-.11,hairShade);
      lock(side*.69,.28,-.19,.16,.25,.18,-side*.22,-.12,black);
    }
    // Headphones draped on neck: silver earcups either side of collar.
    if (rewardFlags.headphones) {
      cylinder(moving,.29,.29,.20,-.73,3.78,.2,darkMetal,[0,0,Math.PI/2]);
      cylinder(moving,.25,.25,.21,-.84,3.78,.2,silver,[0,0,Math.PI/2]);
      cylinder(moving,.29,.29,.20,.73,3.78,.2,darkMetal,[0,0,Math.PI/2]);
      cylinder(moving,.25,.25,.21,.84,3.78,.2,silver,[0,0,Math.PI/2]);
      line(moving,[[-.7,3.8,.17],[-.45,3.56,.09],[0,3.54,.05],[.45,3.56,.09],[.7,3.8,.17]],.09,black);
    }
    // ID badge attached to chest
    if (rewardFlags.badge) {
      line(moving,[[.15,3.7,.6],[.23,3.36,.64],[.27,3.16,.66]],.025,black);
      box(moving,.3,.37,.055,.27,3.02,.67,coal,.025);
      box(moving,.235,.26,.065,.27,3.0,.71,sole,.014);
      box(moving,.12,.04,.073,.27,3.03,.75,silver,.008);
    }
    // Sword / baton in back scabbard angled at hip (reward item)
    if(rewardFlags.sword) {
      const sword = new THREE.Group();
      sword.position.set(.76,2.24,-.52);
      sword.rotation.z=-.59;
      sword.rotation.x=-.20;
      moving.add(sword);
      cylinder(sword,.085,.085,1.67,0,-.65,0,black);
      cylinder(sword,.11,.11,.18,0,.27,0,silver);
      cylinder(sword,.11,.11,.5,0,.59,0,coal);
      for(let i=0;i<4;i++) cylinder(sword,.114,.114,.022,0,.42+i*.1,0,silver);
    }
    // White bear bag charm hanging from right belt
    if(rewardFlags.charm) {
      cylinder(moving,.064,.064,.12,.77,2.16,.42,silver,[Math.PI/2,0,0]);
      line(moving,[[.77,2.16,.51],[.79,1.98,.55],[.79,1.86,.56]],.032,silver);
      sphere(moving,.20,.22,.13,.79,1.70,.58,sole);
      sphere(moving,.08,.08,.075,.64,1.85,.60,sole);
      sphere(moving,.08,.08,.075,.94,1.85,.60,sole);
      sphere(moving,.035,.034,.03,.72,1.72,.71,eyeMat);
      sphere(moving,.035,.034,.03,.86,1.72,.71,eyeMat);
      sphere(moving,.035,.03,.03,.79,1.65,.72,warmPink);
      sphere(moving,.055,.05,.028,.61,1.66,.69,warmPink);
      sphere(moving,.055,.05,.028,.98,1.66,.69,warmPink);
      box(moving,.13,.15,.10,.79,1.51,.59,sole,.04);
      box(moving,.12,.12,.06,.72,1.89,.55,yellow,.025);
    }

    // Simple soft stage floor, not needed when background is transparent.
    if (!transparent) {
      const floor = mesh(scene,new THREE.PlaneGeometry(200,200),mat('#222630'),[0,-.02,0],[-Math.PI/2,0,0]);
      floor.receiveShadow=true;
      const shadow = mesh(scene,new THREE.CircleGeometry(1.6,32),new THREE.MeshBasicMaterial({color:'#090b10',transparent:true,opacity:.12}),[0,.002,.04],[-Math.PI/2,0,0]);
      shadow.castShadow=false;
    }

    let raf = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let yaw = -.16, pitch = .015;
    let isDragging = false, px=0,py=0;
    let zoom = cameraDistance;
    const clamp=(v:number,min:number,max:number)=>Math.max(min,Math.min(max,v));
    const pointerDown=(ev:PointerEvent)=>{ if(!interactive)return;isDragging=true;px=ev.clientX;py=ev.clientY;host.setPointerCapture(ev.pointerId); };
    const pointerMove=(ev:PointerEvent)=>{
      if(!isDragging)return;
      yaw+=(ev.clientX-px)*.008;
      pitch=clamp(pitch+(ev.clientY-py)*.003,-.28,.3);
      px=ev.clientX;py=ev.clientY;
    };
    const pointerUp=()=>{isDragging=false;};
    const wheel=(ev:WheelEvent)=>{ if(!interactive)return;ev.preventDefault();zoom=clamp(zoom+ev.deltaY*.008,6.5,14); };
    host.addEventListener('pointerdown',pointerDown);
    host.addEventListener('pointermove',pointerMove);
    host.addEventListener('pointerup',pointerUp);
    host.addEventListener('pointercancel',pointerUp);
    host.addEventListener('wheel',wheel,{passive:false});

    const size=()=>{
      if(disposed)return;
      const w=Math.max(1,host.clientWidth);
      const h=Math.max(1,host.clientHeight);
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      camera.updateProjectionMatrix();
    };
    host.appendChild(renderer.domElement);
    const obs=typeof ResizeObserver!=='undefined'?new ResizeObserver(size):null;
    obs?.observe(host);
    window.addEventListener('resize',size);
    size();

    const animate=()=>{
      raf=requestAnimationFrame(animate);
      const t=clock.getElapsedTime();
      if(autoRotate&&!isDragging) yaw+=.003;
      moving.rotation.y=yaw;
      moving.rotation.x=pitch;
      camera.position.set(0,2.85,zoom);
      camera.lookAt(0,2.47,0);
      moving.position.y=Math.sin(t*1.8)*.045;
      leftLegPivot.rotation.x=0;rightLegPivot.rotation.x=0;
      leftArm.rotation.z=-.07;rightArm.rotation.z=.07;
      leftArm.rotation.x=0;rightArm.rotation.x=0;
      if(animation==='walk') {
        leftLegPivot.rotation.x=Math.sin(t*5)*.32;
        rightLegPivot.rotation.x=-Math.sin(t*5)*.32;
        leftArm.rotation.x=-Math.sin(t*5)*.27;
        rightArm.rotation.x=Math.sin(t*5)*.27;
        moving.position.y=Math.abs(Math.sin(t*5))*.065;
      } else if(animation==='wave') {
        rightArm.rotation.z=-2.7;
        rightArm.rotation.x=Math.sin(t*6)*.24;
      } else if(animation==='celebrate') {
        leftArm.rotation.z=2.4;
        rightArm.rotation.z=-2.4;
        moving.position.y=.09+Math.abs(Math.sin(t*5))*.16;
      } else {
        leftArm.rotation.z=-.07+Math.sin(t*1.2)*.02;
        rightArm.rotation.z=.07-Math.sin(t*1.2)*.02;
      }
      // Very simple blinking, no bitmap textures required.
      const blink = t%4.4;
      const blinkScale = blink>4.22 ? Math.max(.07,Math.abs(blink-4.31)/.09) : 1;
      eyes.forEach(e=>e.scale.y=(mood==='focused'?.76:1)*blinkScale);
      renderer.render(scene,camera);
    };
    animate();

    return ()=>{
      disposed=true;
      cancelAnimationFrame(raf);
      obs?.disconnect();
      window.removeEventListener('resize',size);
      host.removeEventListener('pointerdown',pointerDown);
      host.removeEventListener('pointermove',pointerMove);
      host.removeEventListener('pointerup',pointerUp);
      host.removeEventListener('pointercancel',pointerUp);
      host.removeEventListener('wheel',wheel);
      scene.traverse(obj=>{
        if(obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const materials=Array.isArray(obj.material)?obj.material:[obj.material];
          materials.forEach(m=>m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  },[rewardKey, background, transparent, mood, animation, interactive, autoRotate, cameraDistance]);

  return <div ref={holder} className={className} role="img" aria-label="Avatar 3D style Roblox interactif"
    style={{width,height,overflow:'hidden',touchAction:'none',...style}} />;
}
