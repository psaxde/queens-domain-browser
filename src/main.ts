import './style.css';
const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
const ctx = canvas.getContext('2d')!;
const message = document.querySelector('#message')!;
const health = document.querySelector<HTMLSpanElement>('#health')!;
const keys = new Set<string>();
const player = { x: 480, y: 380, hp: 100, attacking: 0 };
const shrine = { x: 480, y: 125, lit: false };
const sentinels = [{ x: 235, y: 235, hp: 3, phase: 0 }, { x: 720, y: 285, hp: 3, phase: 1 }];
let last = performance.now();
addEventListener('keydown', e => { keys.add(e.key.toLowerCase()); if (e.key === ' ') strike(); if (e.key.toLowerCase() === 'e') interact(); });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
canvas.addEventListener('click', strike);
function strike() { if (player.attacking <= 0) { player.attacking = .28; message.textContent = 'Endu answers with a flash of silver.'; for (const s of sentinels) if (Math.hypot(s.x-player.x,s.y-player.y)<105) s.hp--; } }
function interact() { if (Math.hypot(shrine.x-player.x, shrine.y-player.y)<80) { shrine.lit = true; message.textContent = 'A voice beneath the stone whispers: “Find me below.”'; } }
function tick(now:number) { const dt = Math.min((now-last)/1000,.05); last=now; const speed=170*dt; if(keys.has('w')||keys.has('arrowup')) player.y-=speed; if(keys.has('s')||keys.has('arrowdown')) player.y+=speed; if(keys.has('a')||keys.has('arrowleft')) player.x-=speed; if(keys.has('d')||keys.has('arrowright')) player.x+=speed; player.x=Math.max(50,Math.min(910,player.x)); player.y=Math.max(55,Math.min(490,player.y)); player.attacking=Math.max(0,player.attacking-dt); for(const s of sentinels){ if(s.hp<=0) continue; s.phase+=dt; const dx=player.x-s.x,dy=player.y-s.y,d=Math.hypot(dx,dy); if(d<210){s.x+=dx/d*28*dt;s.y+=dy/d*28*dt;} if(d<28){player.hp=Math.max(0,player.hp-12*dt);message.textContent='The sentinel drinks your light.';} } draw(); requestAnimationFrame(tick); }
function draw(){ const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#090d1a');g.addColorStop(1,'#241326');ctx.fillStyle=g;ctx.fillRect(0,0,960,540); ctx.strokeStyle='#493552';ctx.lineWidth=2; for(let x=0;x<960;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,540);ctx.stroke();} for(let y=0;y<540;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(960,y);ctx.stroke();} ctx.fillStyle=shrine.lit?'#f7bd63':'#75506c';ctx.beginPath();ctx.arc(shrine.x,shrine.y,38+Math.sin(performance.now()/400)*3,0,Math.PI*2);ctx.fill();ctx.fillStyle='#171526';ctx.fillRect(shrine.x-18,shrine.y-12,36,24); for(const s of sentinels){if(s.hp<=0)continue;ctx.fillStyle='#ca3c69';ctx.beginPath();ctx.arc(s.x,s.y,18,0,Math.PI*2);ctx.fill();ctx.fillStyle='#ffcf91';ctx.fillRect(s.x-7,s.y-4,4,4);ctx.fillRect(s.x+3,s.y-4,4,4);} ctx.save();ctx.translate(player.x,player.y);ctx.fillStyle='#78d5c9';ctx.beginPath();ctx.arc(0,0,17,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#edf6d8';ctx.lineWidth=4;ctx.rotate(Math.atan2(125-player.y,480-player.x));ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(player.attacking?70:38,0);ctx.stroke();ctx.restore(); health.style.width=`${player.hp}%`; }
requestAnimationFrame(tick);
