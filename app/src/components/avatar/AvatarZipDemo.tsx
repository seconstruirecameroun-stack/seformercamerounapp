import { useState } from 'react';
import Avatar3D, { type AvatarAnimation, type AvatarMood } from './AvatarZip';

export default function AvatarDemo() {
  const [animation, setAnimation] = useState<AvatarAnimation>('idle');
  const [mood, setMood] = useState<AvatarMood>('happy');
  const [earnedStars, setEarnedStars] = useState(6);
  return <main style={{fontFamily:'system-ui',margin:'auto',maxWidth:760,padding:20,color:'#212530'}}>
    <h1>Mon avatar 3D</h1>
    <p>Glisse pour faire pivoter le personnage. Utilise la molette pour zoomer.</p>
    <Avatar3D height={520} animation={animation} mood={mood}
      rewards={{glasses:earnedStars>=1,headphones:earnedStars>=2,badge:earnedStars>=3,
        charm:earnedStars>=4,watch:earnedStars>=5,sword:earnedStars>=6}} />
    <div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:12}}>
      {(['idle','wave','celebrate','walk'] as AvatarAnimation[]).map(a=><button
        key={a} onClick={()=>setAnimation(a)}>{a}</button>)}
      <button onClick={()=>setMood(mood==='happy'?'focused':'happy')}>Changer l'expression</button>
      <button onClick={()=>setEarnedStars(s=>Math.max(0,s-1))}>− Étoile</button>
      <strong>{earnedStars} étoiles</strong>
      <button onClick={()=>setEarnedStars(s=>Math.min(6,s+1))}>+ Étoile</button>
    </div>
  </main>;
}
