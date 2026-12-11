// Run from repository root: node scripts/render-bottom-hud.mjs
import fs from 'node:fs';
function render(l,t){
const resolve=v=>{if(typeof v==="string"&&v.startsWith("{")){let a=v.slice(1,-1).split(".").reduce((o,k)=>o[k],t).$value;return resolve(a)}if(v&&typeof v==="object"&&"hex"in v)return v.hex;if(v&&typeof v==="object"&&"value"in v)return v.value;return v};
const n=resolve, s=l.surface,b=l.battery,h=l.healing,m=l.matrix,k=l.keycap,a=l.actions;let out=[];
const path=(d,f,stroke="none",sw=1)=>out.push(`<path d="${d}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`);
const rect=(x,y,w,h,c,f,st="none")=>path(`M${x+c} ${y} H${x+w-c} L${x+w} ${y+c} V${y+h-c} L${x+w-c} ${y+h} H${x+c} L${x} ${y+h-c} V${y+c} Z`,f,st);
const label=(x,y,str,size,family="Inter",weight=500)=>out.push(`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="${family},sans-serif" font-weight="${weight}" font-size="${size}" fill="${n("{color.text}")}">${str}</text>`);
const W=s.width,H=s.height,L=s.leftShoulder,R=W-s.rightShoulder,U=n(s.topRise),D=n(s.bottomRise),C=n(s.cut);
out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><title>Bottom HUD — generated geometry; action icons are placeholders</title><defs><linearGradient id="surface" x2="0" y2="1"><stop stop-color="${n(s.gradient[0])}"/><stop offset="1" stop-color="${n(s.gradient[1])}"/></linearGradient></defs>`);
out.push(`<g fill-opacity="${n(s.opacity)}">`);path(`M${C} 0 H${L} L${L+U} ${U} H${R-U} L${R} 0 H${W-C} L${W} ${C} V${H-C} L${W-C} ${H} H${R} L${R-D} ${H-D} H${L+D} L${L} ${H} H${C} L0 ${H-C} V${C} Z`,"url(#surface)",n(s.stroke),n(s.strokeWidth));out.push("</g>");
b.positions.forEach(([x,y],i)=>{let w=n(b.width),sh=n(b.segmentHeight),c=n(b.cut);for(let j=0;j<b.count;j++){let yy=y+j*(sh+n(b.gap)),f=Math.max(0,Math.min(1,(i?l.preview.xp:l.preview.health)*b.count-(b.count-1-j)));rect(x,yy,w,sh,c,n(b.empty));if(f){let id=`b${i}-${j}`;out.push(`<clipPath id="${id}"><rect x="${x}" y="${yy+sh*(1-f)}" width="${w}" height="${sh*f}"/></clipPath><g clip-path="url(#${id})">`);rect(x,yy,w,sh,c,n(i?b.xp:b.health));out.push("</g>")}}});
let [dx,dy]=l.durability.position;out.push(`<g transform="translate(${dx} ${dy})">`);path("M0 4 L12 0 L24 4 V12 Q24 19 12 24 Q0 19 0 12 Z","none",n(l.durability.color),1.5);path("M6 11 L10 15 L18 7","none",n(l.durability.color),2);out.push("</g>");
const cap=(cx,y,str,max=48)=>{let w=Math.min(max,Math.max(24,Math.ceil((str.length*n(k.font)*.62+2*n(k.paddingX))/4)*4));rect(cx-w/2,y,w,n(k.height),n(k.cut),n("{palette.surface.2}"),n("{color.textDisabled}"));label(cx,y+n(k.height)/2,str,n(k.font))};
let idx=0;for(let row=0;row<h.rows;row++){let count=Math.ceil((h.previewCapacity-row)/h.rows),size=n(h.slot),gap=n(h.gap),x=h.centerX-(count*size+(count-1)*gap)/2,y=h.y+row*(size+gap);for(let j=0;j<count;j++,idx++){let xx=x+j*(size+gap),col=n(idx<h.previewAvailable?h.available:h.consumed);rect(xx,y,size,size,n(h.cut),n("{color.surfaceHigh}"),col);path(`M${xx+12} ${y+5} V${y+19} M${xx+5} ${y+12} H${xx+19}`,"none",col,4)}}cap(h.centerX,k.healingY,l.preview.healingBinding);
label(l.level.centerX,l.level.y+l.level.height/2,`LVL ${l.preview.level}`,n(l.level.font),"Rajdhani",600);
let [mx,my]=m.origin,cs=m.chipSize;for(let i=0;i<m.rows.length;i++){let y=my+i*(cs+n(m.rowGap));for(let j=0;j<m.previewSlots;j++)rect(mx+j*(cs+n(m.chipGap)),y,cs,cs,n(m.chipCut),n(m.colors[j<l.preview.occupied[i]?0:j===l.preview.occupied[i]?1:2]));rect(mx+m.previewSlots*cs+(m.previewSlots-1)*n(m.chipGap)+n(m.firmwareGap),y,n(m.firmwareWidth),cs,n(m.firmwareCut),n(m.colors[l.preview.firmware[i]]))}
let [x,y]=a.origin,sz=n(a.slot);const icons=["M12 35 L31 10 L38 16 L19 37 Z M10 28 L23 39","M16 9 H31 V24 L37 29 V35 H11 V29 L16 24 Z M6 38 H42","M24 7 L28 19 L41 24 L28 29 L24 41 L20 29 L7 24 L20 19 Z","M8 32 L26 13 L23 25 L39 13 L32 33 M9 39 H30","M13 36 L34 9 L39 14 L18 38 Z M10 29 L22 40","M7 29 Q24 0 41 29 M10 35 Q24 12 38 35 M18 36 L34 12"];let ai=0;
a.groups.forEach(g=>{g.forEach((key,j)=>{rect(x,y,sz,sz,n(a.cut),n("{color.surfaceHigh}"),n("{color.outline}"));out.push(`<g transform="translate(${x} ${y})">`);path(icons[ai++],"none",n(ai>4?"{color.feedback.warning}":"{color.primary}"),2);out.push("</g>");cap(x+sz/2,y+sz-n(k.overlap),key);x+=sz+(j<g.length-1?n(a.gap):0)});x+=n(a.groupGap)});
return out.join("\n")+"\n</svg>\n";
}
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
fs.writeFileSync('gameplay/bottom-hud.svg',render(read('gameplay/bottom-hud.layout.yaml'),read('tokens/aetherion.tokens.json')));
