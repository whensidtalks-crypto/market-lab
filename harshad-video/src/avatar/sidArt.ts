// @ts-nocheck
/* Sid's 2D avatar artwork, ported verbatim from the "Talking Avatar Studio" artifact.
   Every layer is a 1080x1920 SVG string (same coordinate space as the artifact's canvas). */
const W = 1080, H = 1920;
const tctx = document.createElement("canvas").getContext("2d");
let rnd = Math.random;
function seeded(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=(a,b)=>a+(b-a)*rnd(), pick=a=>a[Math.floor(rnd()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const SK={line:'#8a5a40',shade:'#C08A66',deep:'#A06E50'};
const BLURS=[3,4,8,16,30,60].map(n=>`<filter id="b${n}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${n}"/></filter>`).join('');
const svg=(inner,defs='')=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${BLURS}${defs}</defs>${inner}</svg>`;
const MIR=s=>`<g transform="translate(1080 0) scale(-1 1)">${s}</g>`;

/* ---------- geometry ---------- */
export const FACE="M345 700 C340 820 345 920 380 1010 C420 1100 480 1150 540 1155 C600 1150 660 1100 700 1010 C735 920 740 820 735 700 C730 600 650 545 540 545 C430 545 350 600 345 700 Z";
const HAIR="M336 792 C328 712 334 640 360 592 C384 544 440 506 510 494 C575 484 650 492 700 516 C746 540 764 582 760 632 C757 684 752 740 746 792 L730 792 C730 720 726 668 712 632 C686 612 640 600 598 598 C540 596 470 604 420 620 C384 634 366 676 356 792 Z";
const BEARD="M345 800 L360 800 C364 878 382 956 420 1016 C444 1052 466 1052 480 1040 C504 1046 576 1046 600 1040 C614 1052 636 1052 660 1016 C698 956 716 878 720 800 L735 800 C740 880 728 990 696 1052 C658 1120 604 1152 540 1156 C476 1152 422 1120 384 1052 C352 990 340 880 345 800 Z";
const SOUL="M528 1042 C534 1038 546 1038 552 1042 L546 1064 C543 1069 537 1069 534 1064 Z";
const MUST="M468 988 C484 973 512 967 540 972 C568 967 596 973 612 988 C614 993 609 996 604 993 C588 985 566 982 540 984 C514 982 492 985 476 993 C471 996 466 993 468 988 Z";
const EAR="M352 772 C326 760 304 784 306 826 C308 868 322 908 350 922 C356 900 356 800 352 772 Z";
export const LENS="M382 815 A64 60 0 1 1 510 815 A64 60 0 1 1 382 815 Z";
const BROW="M390 746 C412 724 462 714 506 726 C512 730 510 740 502 740 C466 732 424 736 398 754 C390 758 386 752 390 746 Z";
export const JAW="M446 986 C470 1006 505 1014 540 1014 C575 1014 610 1006 634 986 C652 1060 648 1130 612 1172 C584 1204 496 1204 468 1172 C432 1130 428 1060 446 986 Z";
export function eyeShape(cx,s){const P=(dx,y)=>`${cx+s*dx} ${y}`;return `M${P(-40,818)} C${P(-25,799)} ${P(15,794)} ${P(40,813)} C${P(20,830)} ${P(-20,833)} ${P(-40,818)} Z`}

/* ---------- procedural strands ---------- */
function curl(x,y,a,len,bend){const ex=x+Math.cos(a)*len,ey=y+Math.sin(a)*len,mx=(x+ex)/2-Math.sin(a)*bend,my=(y+ey)/2+Math.cos(a)*bend;return `M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
function strands(pathStr,n,bb,gen){const p=new Path2D(pathStr),b={};let made=0,tries=0;
  while(made<n&&tries<n*10){tries++;const x=R(bb[0],bb[2]),y=R(bb[1],bb[3]);if(!tctx.isPointInPath(p,x,y))continue;const s=gen(x,y);const k=s.c+'|'+s.w+'|'+(s.o||1);(b[k]=b[k]||[]).push(s.d);made++}
  return Object.entries(b).map(([k,d])=>{const[c,w,o]=k.split('|');return `<path d="${d.join('')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`}).join('')}
const DARK=['#0a0807','#14100e','#1f1916','#2b2320'],GREY=['#8c8681','#a8a29c','#77716c'];

/* ---------- head ---------- */
const eyeShadow=cx=>`<ellipse cx="${cx}" cy="844" rx="46" ry="13" fill="#9a6444" opacity=".14" filter="url(#b8)"/>
<ellipse cx="${cx}" cy="798" rx="52" ry="22" fill="#a06a4a" opacity=".2" filter="url(#b8)"/>`;
/* the eyeball, drawn per frame: gx/gy move the iris (gaze) */
export function eyeSVG(cx,s,id,gx=0,gy=0){const P=(dx,y)=>`${cx+s*dx} ${y}`;const ix=cx+s*2+gx,iy=813+gy;return `
<path d="${eyeShape(cx,s)}" fill="url(#white)"/>
<g clip-path="url(#${id})">
 <circle cx="${ix}" cy="${iy}" r="17" fill="url(#iris)"/>
 <circle cx="${ix}" cy="${iy}" r="17" fill="none" stroke="#0b0604" stroke-width="2.2"/>
 <circle cx="${ix}" cy="${iy}" r="7.5" fill="#050302"/>
 <path d="M${cx-44} 788 L${cx+44} 788 L${cx+44} 798 Q${cx} 816 ${cx-44} 798Z" fill="#3a2216" opacity=".5" filter="url(#b4)"/>
 ${Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2;return `<path d="M${(ix+Math.cos(a)*8).toFixed(1)} ${(iy+Math.sin(a)*8).toFixed(1)} L${(ix+Math.cos(a)*16).toFixed(1)} ${(iy+Math.sin(a)*16).toFixed(1)}" stroke="#8a5a34" stroke-width="1.1" opacity=".35"/>`}).join('')}
 <circle cx="${ix-7+gx*0.2}" cy="${iy-7}" r="4.6" fill="#fff" opacity=".95"/>
 <circle cx="${ix+6}" cy="${iy+7}" r="1.9" fill="#fff" opacity=".6"/>
</g>
<path d="M${P(-43,820)} C${P(-25,797)} ${P(15,791)} ${P(43,812)}" fill="none" stroke="#140b07" stroke-width="5.5" stroke-linecap="round"/>
<path d="M${P(-43,820)} l${-s*7} -4 M${P(-34,808)} l${-s*5} -6 M${P(-22,800)} l${-s*3} -6" stroke="#140b07" stroke-width="2" stroke-linecap="round"/><path d="M${P(-32,825)} C${P(-12,833)} ${P(14,831)} ${P(32,819)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".35"/>
<path d="M${P(-38,805)} C${P(-20,786)} ${P(18,782)} ${P(40,799)}" fill="none" stroke="${SK.line}" stroke-width="2.5" opacity=".7"/>
<path d="M${P(-36,823)} C${P(-15,835)} ${P(18,833)} ${P(38,816)}" fill="none" stroke="${SK.line}" stroke-width="2" opacity=".55"/>`}

export function headSVG(rim){
  rnd=seeded(7);
  const defs=`
<radialGradient id="skin" cx="44%" cy="40%" r="70%"><stop offset="0" stop-color="#F3D2B2"/><stop offset=".55" stop-color="#E2B48E"/><stop offset="1" stop-color="#C38E69"/></radialGradient>
<linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2421"/><stop offset=".6" stop-color="#151110"/><stop offset="1" stop-color="#0c0a09"/></linearGradient>
<radialGradient id="iris" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#5e3a22"/><stop offset=".6" stop-color="#2e190d"/><stop offset="1" stop-color="#120905"/></radialGradient>
<linearGradient id="white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9ada2"/><stop offset=".45" stop-color="#EDE5DC"/><stop offset="1" stop-color="#d6ccc2"/></linearGradient>
<clipPath id="faceC"><path d="${FACE}"/></clipPath><clipPath id="hairC"><path d="${HAIR}"/></clipPath>
<clipPath id="eyeL"><path d="${eyeShape(455,1)}"/></clipPath><clipPath id="eyeR"><path d="${eyeShape(625,-1)}"/></clipPath>`;
  const ear=`<path d="${EAR}" fill="url(#skin)" stroke="${SK.line}" stroke-width="3"/><path d="M340 800 C326 802 320 822 324 848 C328 872 336 886 346 894" fill="none" stroke="${SK.deep}" stroke-width="4" opacity=".6"/><path d="M338 830 C332 840 334 856 342 862" fill="none" stroke="${SK.deep}" stroke-width="3" opacity=".5"/><ellipse cx="334" cy="850" rx="14" ry="40" fill="${SK.deep}" opacity=".25" filter="url(#b4)"/>`;
  const hairS=strands(HAIR,1150,[326,480,772,795],(x,y)=>{
    const side=(x<392||x>700)&&y>580, grey=false;
    let a,len,bend,w;
    if(side){a=-Math.PI/2+(x<540?.22:.05)+R(-.18,.18);len=R(14,28);bend=R(-3,3);w=1.8}
    else if(y<560){a=-Math.PI/2+.3+R(-.25,.25);len=R(22,40);bend=R(-4,4);w=pick([1.8,2.3,2.8])}
    else{a=-Math.PI/2+.38-(x-540)/600*.25+R(-.18,.18);len=R(28,56);bend=R(-6,6);w=pick([1.8,2.3,2.8])}
    const c=grey?pick(GREY):(y<560&&rnd()<.22?'#3c3430':pick(DARK));
    return{d:curl(x,y,a,len,bend),c,w,o:.92}});
  const WP=[];for(let k=0;k<15;k++){const x=388+k*25+R(-4,4),y=490+Math.pow((x-560)/185,2)*74;WP.push([x,y,R(12,16),R(22,38),R(6,14),1]);if(k<14)WP.push([x+12.5,y-2,R(7,10),R(9,16),R(3,7),0])}
  const spikes=WP.map(([x,y,w,h,tl])=>`M${(x-w).toFixed(1)} ${(y+12).toFixed(1)} Q${(x-w*.3).toFixed(1)} ${(y-h*.4).toFixed(1)} ${(x+tl).toFixed(1)} ${(y-h).toFixed(1)} Q${(x+w*.25).toFixed(1)} ${(y-h*.35).toFixed(1)} ${(x+w).toFixed(1)} ${(y+12).toFixed(1)} Z`).join(' ');
  const spikeHL=WP.filter(v=>v[5]).map(([x,y,w,h,tl])=>`M${(x-2).toFixed(1)} ${(y+8).toFixed(1)} Q${(x+tl*.3).toFixed(1)} ${(y-h*.4).toFixed(1)} ${(x+tl*.8).toFixed(1)} ${(y-h*.82).toFixed(1)}`).join(' ');
  const beardS=strands(BEARD,2200,[336,795,745,1160],(x,y)=>({d:curl(x,y,Math.PI/2+(x-540)/420*.6+R(-.35,.35),R(3,5.5),R(-1,1)),c:rnd()<.03?pick(GREY):pick(['#0a0808','#141111','#1c1818']),w:pick([1.2,1.6]),o:.55}));
  const soulS=strands(SOUL,70,[518,1036,562,1084],(x,y)=>({d:curl(x,y,Math.PI/2+R(-.2,.2),R(6,11),R(-2,2)),c:rnd()<.3?pick(GREY):pick(DARK),w:1.8}));
  const glassShadow=`<g opacity=".2" filter="url(#b4)" transform="translate(54 93.5) scale(.9)"><path d="${LENS}" fill="none" stroke="#2a140a" stroke-width="11"/>${MIR(`<path d="${LENS}" fill="none" stroke="#2a140a" stroke-width="11"/>`)}</g>`;
  const body=`
${ear}${MIR(ear)}
<path d="${FACE}" fill="url(#skin)"/>
<g clip-path="url(#faceC)">
 <path d="M700 640 C745 760 740 900 690 1040 L640 1040 C690 900 700 760 670 640 Z" fill="#9a6040" opacity=".28" filter="url(#b16)"/>
 <path d="M380 640 C350 760 352 900 392 1040 L420 1040 C392 900 388 760 410 640 Z" fill="#9a6040" opacity=".15" filter="url(#b16)"/>
 <ellipse cx="560" cy="636" rx="200" ry="28" fill="#6b3f28" opacity=".35" filter="url(#b16)"/>
 <ellipse cx="420" cy="905" rx="55" ry="36" fill="#F7D3B4" opacity=".45" filter="url(#b16)"/>
 <ellipse cx="662" cy="905" rx="40" ry="30" fill="#E6B48A" opacity=".18" filter="url(#b16)"/>
 <ellipse cx="515" cy="672" rx="85" ry="26" fill="#fff" opacity=".17" filter="url(#b8)"/>
 <ellipse cx="350" cy="790" rx="18" ry="50" fill="#8a5434" opacity=".25" filter="url(#b8)"/>
 <ellipse cx="730" cy="790" rx="18" ry="50" fill="#8a5434" opacity=".25" filter="url(#b8)"/>
</g>
<path d="${FACE}" fill="none" stroke="${SK.line}" stroke-width="3" opacity=".5"/>
<path d="M520 760 C514 820 506 870 500 905" stroke="${SK.shade}" stroke-width="14" fill="none" opacity=".35" filter="url(#b8)"/>
<path d="M566 770 C573 830 580 880 584 905" stroke="${SK.deep}" stroke-width="16" fill="none" opacity=".32" filter="url(#b8)"/>
<ellipse cx="540" cy="952" rx="56" ry="12" fill="${SK.deep}" opacity=".4" filter="url(#b8)"/>
<ellipse cx="537" cy="914" rx="17" ry="11" fill="#FFE3C8" opacity=".55" filter="url(#b4)"/><path d="M534 790 C532 830 532 870 535 900" stroke="#FFE8D2" stroke-width="7" fill="none" opacity=".35" filter="url(#b4)"/><ellipse cx="420" cy="930" rx="45" ry="26" fill="#E89A86" opacity=".16" filter="url(#b16)"/><ellipse cx="660" cy="930" rx="45" ry="26" fill="#E89A86" opacity=".14" filter="url(#b16)"/>
<path d="M507 900 C487 911 487 940 506 946" fill="none" stroke="${SK.line}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M573 900 C593 911 593 940 574 946" fill="none" stroke="${SK.line}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M506 946 C520 953 560 953 574 946" fill="none" stroke="${SK.line}" stroke-width="2.5" opacity=".55"/>
<ellipse cx="519" cy="942" rx="11" ry="5" transform="rotate(-12 519 942)" fill="#6a3a28"/>
<ellipse cx="561" cy="942" rx="11" ry="5" transform="rotate(12 561 942)" fill="#6a3a28"/>
${eyeShadow(455)}${eyeShadow(625)}
${glassShadow}
<g clip-path="url(#faceC)"><path d="${BEARD}" fill="#2a2629" opacity=".36" filter="url(#b4)"/><path d="${SOUL}" fill="#2a2629" opacity=".5" filter="url(#b3)"/>
${beardS}${soulS}</g>

<path d="${spikes}" fill="#141110"/><path d="${HAIR}" fill="url(#hairG)"/><path d="${spikeHL}" stroke="#4e4540" stroke-width="2.4" stroke-linecap="round" opacity=".65" fill="none"/>
<g clip-path="url(#hairC)">${hairS}
 <path d="M430 548 C490 508 600 500 690 528" stroke="#7a706a" stroke-width="20" fill="none" opacity=".25" filter="url(#b8)"/>
 <path d="M430 610 C500 592 610 590 712 628" stroke="#000" stroke-width="22" fill="none" opacity=".35" filter="url(#b8)"/>
</g>
<path d="${HAIR}" fill="none" stroke="#070505" stroke-width="2.5" opacity=".55"/>
${rim?`<g opacity=".32" filter="url(#b4)" fill="none" stroke="${rim}"><path d="M738 690 C744 820 736 930 700 1015" stroke-width="6"/><path d="M704 516 C750 542 764 584 760 634 C757 686 752 740 746 792" stroke-width="7"/></g>`:''}`;
  return svg(body,defs);
}
export function browOne(){rnd=seeded(31);
  return `<path d="${BROW}" fill="#1a1210"/>`+strands(BROW,170,[385,712,512,760],(x,y)=>{const f=clamp((x-390)/116,0,1);return{d:curl(x,y,-Math.PI+f*.75+R(-.15,.15),R(10,18),R(-2,2)),c:rnd()<.05?pick(GREY):pick(DARK),w:pick([2,2.6])}});}
export function browSVG(){rnd=seeded(31);
  const one=`<path d="${BROW}" fill="#1a1210"/>`+strands(BROW,170,[385,712,512,760],(x,y)=>{const f=clamp((x-390)/116,0,1);return{d:curl(x,y,-Math.PI+f*.75+R(-.15,.15),R(10,18),R(-2,2)),c:rnd()<.05?pick(GREY):pick(DARK),w:pick([2,2.6])}});
  return svg(one+MIR(one));}
export function mustSVG(){rnd=seeded(41);
  return svg(`<path d="${MUST}" fill="#2a2629" opacity=".5" filter="url(#b3)"/>`+strands(MUST,320,[460,962,620,1000],(x,y)=>({d:curl(x,y,x<540?Math.PI/2+.2+(540-x)/80*.4+R(-.2,.2):Math.PI/2-.2-(x-540)/80*.4+R(-.2,.2),R(5,9),R(-1.5,1.5)),c:pick(DARK),w:pick([1.4,1.9]),o:.8})));}
export function glassSVG(){
  const lens=`<g clip-path="url(#lc)"><path d="${LENS}" fill="rgba(190,212,232,.10)"/><path d="${LENS}" fill="url(#lensG)"/><path d="M372 900 L452 740 L486 740 L406 900 Z" fill="#fff" opacity=".12"/><path d="M420 900 L500 740 L509 740 L429 900 Z" fill="#fff" opacity=".18"/></g>
<path d="${LENS}" fill="none" stroke="#0d0d0d" stroke-width="11"/>
<path d="${LENS}" fill="none" stroke="#fff" stroke-width="1.4" opacity=".18"/>
<path d="M404 776 A64 60 0 0 1 486 768" fill="none" stroke="#fff" stroke-width="2.6" opacity=".4" stroke-linecap="round"/>
<path d="M420 870 A64 60 0 0 0 476 872" fill="none" stroke="#fff" stroke-width="2" opacity=".15" stroke-linecap="round"/>
<path d="M380 806 L330 794" stroke="#0d0d0d" stroke-width="9" stroke-linecap="round"/>
<circle cx="384" cy="806" r="6.5" fill="#151515" stroke="#2e2e2e" stroke-width="2"/><circle cx="384" cy="806" r="2.8" fill="#040404"/><circle cx="383" cy="804.8" r="1.2" fill="#fff" opacity=".65"/>`;
  return svg(`<g transform="translate(540 815) scale(.9) translate(-540 -815)">`+lens+MIR(lens)+`<path d="M509 802 C524 786 556 786 571 802" fill="none" stroke="#0d0d0d" stroke-width="10" stroke-linecap="round"/><path d="M514 796 C528 786 552 786 566 796" fill="none" stroke="#fff" stroke-width="1.6" opacity=".3"/></g>`,
  `<clipPath id="lc"><path d="${LENS}"/></clipPath><linearGradient id="lensG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#9fd0ff" stop-opacity=".06"/></linearGradient>`);}

/* ---------- body: round-neck tee ---------- */
export const OUT={
 black:{name:'Black tee',base:'#1f1e23',shade:'#0b0a0d',band:'#2c2b31',sheen:.09},
 white:{name:'White tee',base:'#F3F2EF',shade:'#c6c3bd',band:'#e3e1dc',sheen:.22},
 navy:{name:'Navy tee',base:'#22314f',shade:'#111a2e',band:'#2c3d60',sheen:.12},
 olive:{name:'Olive tee',base:'#5a6649',shade:'#353e2b',band:'#667254',sheen:.12},
 maroon:{name:'Maroon tee',base:'#6a2230',shade:'#3b1119',band:'#7a2c3a',sheen:.12}
};
const TEE="M90 1920 C96 1700 112 1530 168 1428 C218 1340 316 1296 432 1262 C470 1306 610 1306 648 1262 C764 1296 862 1340 912 1428 C968 1530 984 1700 990 1920 Z";
export function bodySVG(k,rim){
  rnd=seeded(11);const o=OUT[k];
  const defs=`<clipPath id="torsoC"><path d="${TEE}"/></clipPath>
<pattern id="knit" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="#000" opacity=".18"/><circle cx="0" cy="0" r=".7" fill="#fff" opacity=".05"/></pattern>
<pattern id="rib" width="5" height="40" patternUnits="userSpaceOnUse"><rect width="2" height="40" fill="#000" opacity=".22"/></pattern>
<linearGradient id="shirtG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${o.shade}"/><stop offset=".28" stop-color="${o.base}"/><stop offset=".72" stop-color="${o.base}"/><stop offset="1" stop-color="${o.shade}"/></linearGradient>
<linearGradient id="neckG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C4906C"/><stop offset=".4" stop-color="#DDAE88"/><stop offset="1" stop-color="#B07C5A"/></linearGradient>`;
  const body=`
<path d="M438 1252 C478 1222 602 1222 642 1252 L642 1290 L438 1290 Z" fill="${o.shade}"/>
<path d="M444 1000 L444 1262 C486 1300 594 1300 636 1262 L636 1000 Z" fill="url(#neckG)"/>
<ellipse cx="540" cy="1150" rx="118" ry="58" fill="#7a4a30" opacity=".45" filter="url(#b16)"/>
<path d="M470 1170 C480 1220 480 1250 476 1280" stroke="#a06a4a" stroke-width="10" fill="none" opacity=".25" filter="url(#b8)"/>
<path d="M610 1170 C600 1220 600 1250 604 1280" stroke="#a06a4a" stroke-width="10" fill="none" opacity=".25" filter="url(#b8)"/>
<path d="${TEE}" fill="url(#shirtG)"/><path d="${TEE}" fill="url(#knit)"/>
<g clip-path="url(#torsoC)">
 <path d="M175 1440 C205 1600 205 1780 195 1920" stroke="${o.shade}" stroke-width="90" fill="none" opacity=".55" filter="url(#b30)"/>
 <path d="M905 1440 C875 1600 875 1780 885 1920" stroke="${o.shade}" stroke-width="90" fill="none" opacity=".55" filter="url(#b30)"/>
 <path d="M205 1392 C222 1470 232 1550 238 1640" stroke="#000" stroke-width="3" fill="none" opacity=".25"/>
 <path d="M875 1392 C858 1470 848 1550 842 1640" stroke="#000" stroke-width="3" fill="none" opacity=".25"/>
 <path d="M360 1500 C400 1590 430 1690 440 1820" stroke="#000" stroke-width="22" fill="none" opacity=".16" filter="url(#b16)"/>
 <path d="M720 1500 C680 1590 650 1690 640 1820" stroke="#000" stroke-width="22" fill="none" opacity=".16" filter="url(#b16)"/>
 <path d="M440 1330 C500 1360 580 1360 640 1330" stroke="#000" stroke-width="18" fill="none" opacity=".18" filter="url(#b8)"/>
 <ellipse cx="290" cy="1390" rx="150" ry="52" fill="#fff" opacity="${o.sheen}" filter="url(#b30)"/>
 <ellipse cx="790" cy="1390" rx="150" ry="52" fill="#fff" opacity="${o.sheen*.6}" filter="url(#b30)"/>
 <ellipse cx="540" cy="1560" rx="230" ry="110" fill="#fff" opacity="${o.sheen*.5}" filter="url(#b60)"/>
 <path d="M150 1840 L930 1840 L990 1920 L90 1920Z" fill="#000" opacity=".22" filter="url(#b30)"/>
</g>
<path d="M432 1262 C470 1306 610 1306 648 1262" fill="none" stroke="${o.band}" stroke-width="24" stroke-linecap="round"/>
<path d="M432 1262 C470 1306 610 1306 648 1262" fill="none" stroke="url(#rib)" stroke-width="24" stroke-linecap="round"/>
<path d="M424 1272 C466 1320 614 1320 656 1272" fill="none" stroke="#000" stroke-width="3" opacity=".3"/>
<path d="M440 1250 C474 1290 606 1290 640 1250" fill="none" stroke="#000" stroke-width="3" opacity=".35"/>
${rim?`<path d="M648 1262 C764 1296 862 1340 912 1428 C968 1530 984 1700 990 1920" fill="none" stroke="${rim}" stroke-width="9" opacity=".2" filter="url(#b8)"/>`:''}`;
  return svg(body,defs);
}

/* ---------- backgrounds ---------- */
export const BG={studio:{name:'Studio teal',rim:'#9be7df'},cafe:{name:'Café green',rim:'#ffd59a'},navy:{name:'Navy night',rim:'#7cc4ff'},green:{name:'Green screen',rim:null}};
export function bgSVG(k){
  rnd=seeded(23);
  if(k==='green')return svg('<rect width="1080" height="1920" fill="#00B140"/>');
  const vig=`<rect width="1080" height="1920" fill="url(#vig)"/>`;
  const vd=`<radialGradient id="vig" cx="50%" cy="42%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>`;
  let s='',d=vd;
  const bokeh=(n,cols)=>{let o='';for(let i=0;i<n;i++)o+=`<circle cx="${R(0,1080)|0}" cy="${R(0,1500)|0}" r="${R(16,70)|0}" fill="${pick(cols)}" opacity="${R(.08,.32).toFixed(2)}" filter="url(#b${pick([4,8,16])})"/>`;return o};
  if(k==='studio'){d+=`<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2e32"/><stop offset="1" stop-color="#0a1012"/></linearGradient>`;
    s=`<rect width="1080" height="1920" fill="url(#g)"/><ellipse cx="540" cy="800" rx="520" ry="620" fill="#2f6461" opacity=".55" filter="url(#b60)"/>${bokeh(24,['#f2b54a','#4fd1c5','#ffe1a8'])}`}
  if(k==='cafe'){d+=`<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#40603a"/><stop offset="1" stop-color="#18261a"/></linearGradient>`;
    let leaves='';for(let i=0;i<70;i++)leaves+=`<ellipse cx="${R(-60,1140)|0}" cy="${R(-60,1400)|0}" rx="${R(40,150)|0}" ry="${R(30,110)|0}" fill="${pick(['#2f5a2a','#4b7a3a','#6e9a4c','#1f3d1f','#86ad5c'])}" opacity="${R(.35,.7).toFixed(2)}" filter="url(#b30)"/>`;
    let lat='';for(let i=-5;i<9;i++){lat+=`<path d="M${i*260} -20 L${i*260+1150} 1940 M${i*260} -20 L${i*260-1150} 1940"/>`}
    s=`<rect width="1080" height="1920" fill="url(#g)"/>${leaves}<ellipse cx="260" cy="300" rx="420" ry="320" fill="#fff2c8" opacity=".38" filter="url(#b60)"/><g stroke="#efe9da" stroke-width="26" opacity=".3" filter="url(#b4)">${lat}</g>${bokeh(14,['#fff2c8','#d8f0a8'])}`}
  if(k==='navy'){d+=`<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1430"/><stop offset="1" stop-color="#0c3343"/></linearGradient>`;
    s=`<rect width="1080" height="1920" fill="url(#g)"/><ellipse cx="560" cy="760" rx="480" ry="560" fill="#1e5d86" opacity=".5" filter="url(#b60)"/><path d="M-100 400 L1200 1100" stroke="#fff" stroke-width="120" opacity=".05" filter="url(#b30)"/>${bokeh(26,['#7cc4ff','#9b8cff','#4fd1c5'])}`}
  return svg(s+vig,d);
}
export const uri = (s: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
