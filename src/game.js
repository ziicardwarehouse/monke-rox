import * as FB from './fb.js';
{

/* ================= catalogue ================= */
const ROX='<svg viewBox="0 0 20 20" aria-hidden="true"><polygon points="10,1 18,7 15,18 5,18 2,7" fill="#5ff0ff" stroke="#1aa9c9" stroke-width="1.5"/><polygon points="10,1 13,7 10,18 7,7" fill="#e6feff" opacity=".7"/></svg>';
const COLORS=['#6b4a3a','#3b3b3b','#d94a3c','#f08a24','#e8c53a','#3fae5a','#2f8fd8','#8e5bd6','#ee6fa8','#e9e9e9'];
const ICON_COL='#35664a';
const TIERS=[{k:'bronze',n:'Bronze',min:10,mult:1},{k:'silver',n:'Silver',min:25,mult:1},{k:'gold',n:'Gold',min:75,mult:2},{k:'platinum',n:'Platinum',min:200,mult:3},{k:'diamond',n:'Diamond',min:500,mult:5},{k:'prismatic',n:'Prismatic',min:1000,mult:8}].map((t,i)=>({...t,i}));
const TI=Object.fromEntries(TIERS.map((t,i)=>[t.k,{...t,i}]));
const tierOfPrice=p=>p<=100?'bronze':p<=250?'silver':p<=500?'gold':p<=1000?'platinum':p<=2500?'diamond':'prismatic';
const cap=(c,d)=>`<path d="M27 32 Q28 12 50 12 Q72 12 73 32Z" fill="${c}"/><path d="M62 29 Q82 27 91 34 Q76 37 62 34Z" fill="${d}"/><circle cx="50" cy="12" r="3" fill="${d}"/>`;
const heart=(x,y)=>`<path d="M${x} ${y+6} L${x-7} ${y-1} Q${x-7} ${y-7} ${x-3} ${y-7} Q${x} ${y-7} ${x} ${y-3} Q${x} ${y-7} ${x+3} ${y-7} Q${x+7} ${y-7} ${x+7} ${y-1}Z" fill="#ff3b6b"/>`;
const star=(x,y,r)=>'<polygon fill="#ffc531" stroke="#c98a00" stroke-width="1" points="'+Array.from({length:10},(_,i)=>{const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r;return (x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1)}).join(' ')+'"/>';
const along=(n,f)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),x=(1-t)**2*32+2*(1-t)*t*50+t*t*68,y=(1-t)**2*68+2*(1-t)*t*88+t*t*68;return f(x.toFixed(1),y.toFixed(1),i)}).join('');
const RAW=[
 // hats
 ['party','Party Hat','hat',60,'<polygon points="50,0 37,27 63,27" fill="#ff5fa2"/><path d="M44 13 L56 13 M41 20 L59 20" stroke="#ffe34d" stroke-width="3"/><circle cx="50" cy="2" r="4" fill="#ffe34d"/>'],
 ['headband','Sweatband','hat',65,'<rect x="25" y="28" width="50" height="8" rx="4" fill="#fff"/><rect x="25" y="31" width="50" height="2.5" fill="#d94a3c"/>'],
 ['flower','Flower Clip','hat',75,'<g transform="translate(66 22)"><circle r="5" cy="-6" fill="#ff7eb6"/><circle r="5" cx="6" fill="#ff7eb6"/><circle r="5" cy="6" fill="#ff7eb6"/><circle r="5" cx="-6" fill="#ff7eb6"/><circle r="4" fill="#ffd93b"/></g>'],
 ['beanie','Comfy Beanie','hat',80,'<path d="M26 34 Q50 4 74 34Z" fill="#e64545"/><rect x="24" y="29" width="52" height="9" rx="4" fill="#b32f2f"/><circle cx="50" cy="11" r="6" fill="#fff"/>'],
 ['bow','Big Bow','hat',85,'<path d="M50 18 L35 9 L35 27Z" fill="#ff5fa2"/><path d="M50 18 L65 9 L65 27Z" fill="#ff5fa2"/><circle cx="50" cy="18" r="4" fill="#e03e86"/>'],
 ['cap_red','Red Cap','hat',90,cap('#d94a3c','#a8322a')],
 ['cap_blue','Blue Cap','hat',90,cap('#2f8fd8','#1f5f99')],
 ['cap_green','Green Cap','hat',90,cap('#3fae5a','#2a7a3e')],
 ['leaf','Leaf Crown','hat',120,'<g fill="#5cc46a" stroke="#2f7d3b" stroke-width="1.5"><ellipse cx="30" cy="28" rx="9" ry="4" transform="rotate(-35 30 28)"/><ellipse cx="40" cy="20" rx="9" ry="4" transform="rotate(-65 40 20)"/><ellipse cx="50" cy="17" rx="4" ry="9"/><ellipse cx="60" cy="20" rx="9" ry="4" transform="rotate(65 60 20)"/><ellipse cx="70" cy="28" rx="9" ry="4" transform="rotate(35 70 28)"/></g>'],
 ['beret','Artist Beret','hat',120,'<ellipse cx="44" cy="22" rx="26" ry="10" fill="#c0263a" transform="rotate(-10 44 22)"/><rect x="40" y="8" width="3" height="6" fill="#8a1a28"/>'],
 ['cap_black','Black Cap','hat',140,cap('#262626','#000')],
 ['cat','Cat Ears','hat',140,'<polygon points="28,30 32,8 46,24" fill="#222"/><polygon points="72,30 68,8 54,24" fill="#222"/><polygon points="32,26 34,14 42,23" fill="#ff8fb1"/><polygon points="68,26 66,14 58,23" fill="#ff8fb1"/>'],
 ['cowboy','Cowboy Hat','hat',150,'<path d="M33 28 Q34 6 50 10 Q66 6 67 28Z" fill="#a8703a"/><rect x="34" y="21" width="32" height="5" fill="#5b3a1a"/><ellipse cx="50" cy="28" rx="38" ry="7" fill="#8a5a2b"/>'],
 ['bunny','Bunny Ears','hat',160,'<g fill="#fff" stroke="#ddd"><ellipse cx="38" cy="10" rx="6" ry="16"/><ellipse cx="62" cy="10" rx="6" ry="16"/></g><ellipse cx="38" cy="11" rx="3" ry="11" fill="#ffb6c9"/><ellipse cx="62" cy="11" rx="3" ry="11" fill="#ffb6c9"/>'],
 ['bucket','Bucket Hat','hat',160,'<path d="M32 30 L36 12 Q50 8 64 12 L68 30Z" fill="#c9b48a"/><ellipse cx="50" cy="30" rx="27" ry="5" fill="#b39c70"/>'],
 ['mohawk','Punk Mohawk','hat',180,'<path d="M40 24 L42 4 L46 16 L50 0 L54 16 L58 4 L60 24Z" fill="#ff3b6b"/>'],
 ['banana','Banana Hat','hat',200,'<path d="M22 31 Q46 -6 82 20 Q77 27 70 22 Q48 8 31 33Z" fill="#ffd93b" stroke="#c9a400" stroke-width="2"/><rect x="79" y="15" width="6" height="6" rx="2" fill="#6b4a14"/>'],
 ['devil','Devil Horns','hat',220,'<path d="M32 28 Q26 14 34 6 Q34 18 40 24Z" fill="#d3202a"/><path d="M68 28 Q74 14 66 6 Q66 18 60 24Z" fill="#d3202a"/>'],
 ['propeller','Propeller Cap','hat',230,'<path d="M28 32 Q28 12 50 12 Q72 12 72 32Z" fill="#e8c53a"/><path d="M28 32 Q28 12 50 12 L50 32Z" fill="#2f8fd8"/><rect x="49" y="4" width="2" height="8" fill="#444"/><ellipse cx="42" cy="4" rx="9" ry="2.5" fill="#d94a3c"/><ellipse cx="58" cy="4" rx="9" ry="2.5" fill="#3fae5a"/>'],
 ['chef','Chef Hat','hat',240,'<path d="M34 30 L34 18 Q26 16 30 8 Q34 0 42 4 Q50 -4 58 4 Q66 0 70 8 Q74 16 66 18 L66 30Z" fill="#fff" stroke="#ddd" stroke-width="1.5"/><rect x="34" y="24" width="32" height="6" fill="#eee"/>'],
 ['santa','Santa Hat','hat',260,'<path d="M28 30 Q36 4 62 6 Q78 10 80 24 Q70 14 64 16 Q70 22 72 30Z" fill="#d3202a"/><rect x="26" y="26" width="48" height="8" rx="4" fill="#fff"/><circle cx="80" cy="25" r="5" fill="#fff"/>'],
 ['cone','Traffic Cone','hat',280,'<polygon points="50,-2 35,28 65,28" fill="#ff7a1a"/><polygon points="44,11 56,11 59,17 41,17" fill="#fff"/><rect x="28" y="26" width="44" height="6" rx="2" fill="#e8660c"/>'],
 ['tophat','Fancy Top Hat','hat',300,'<rect x="34" y="0" width="32" height="28" rx="3" fill="#202020"/><rect x="34" y="19" width="32" height="5" fill="#d33"/><rect x="23" y="25" width="54" height="7" rx="3" fill="#202020"/>'],
 ['mushroom','Mushroom Cap','hat',300,'<path d="M20 30 Q22 2 50 2 Q78 2 80 30Z" fill="#e03b3b"/><circle cx="38" cy="14" r="5" fill="#fff"/><circle cx="58" cy="10" r="4" fill="#fff"/><circle cx="66" cy="22" r="3.5" fill="#fff"/><circle cx="32" cy="25" r="3" fill="#fff"/>'],
 ['headphones','Headphones','hat',330,'<path d="M24 46 Q24 14 50 14 Q76 14 76 46" stroke="#222" stroke-width="5" fill="none"/><rect x="18" y="38" width="10" height="18" rx="4" fill="#d94a3c"/><rect x="72" y="38" width="10" height="18" rx="4" fill="#d94a3c"/>'],
 ['pumpkin','Pumpkin Head','hat',350,'<ellipse cx="50" cy="18" rx="24" ry="15" fill="#f08a24"/><path d="M40 6 Q36 18 40 32 M60 6 Q64 18 60 32 M50 3 L50 33" stroke="#c96a12" stroke-width="2" fill="none"/><rect x="48" y="-2" width="4" height="7" fill="#3a7a2a"/>'],
 ['antlers','Antlers','hat',380,'<g stroke="#8a5a2b" stroke-width="4" fill="none" stroke-linecap="round"><path d="M36 26 L28 6 M31 14 L22 12 M29 9 L34 2"/><path d="M64 26 L72 6 M69 14 L78 12 M71 9 L66 2"/></g>'],
 ['pirate','Pirate Hat','hat',400,'<path d="M18 31 Q50 -6 82 31 Q50 22 18 31Z" fill="#1d1d1d"/><circle cx="50" cy="18" r="5" fill="#fff"/><path d="M45 24 L55 14 M45 14 L55 24" stroke="#fff" stroke-width="2"/>'],
 ['gradcap','Graduation Cap','hat',420,'<polygon points="50,6 84,16 50,26 16,16" fill="#222"/><rect x="36" y="20" width="28" height="10" fill="#222"/><path d="M80 17 L80 30" stroke="#ffc531" stroke-width="2"/><circle cx="80" cy="31" r="2.5" fill="#ffc531"/>'],
 ['viking','Viking Helmet','hat',520,'<path d="M28 32 Q28 10 50 10 Q72 10 72 32Z" fill="#9aa3ad"/><rect x="27" y="28" width="46" height="6" fill="#6b4a2b"/><path d="M30 20 Q18 14 20 2 Q26 14 34 16Z" fill="#f1e6cf"/><path d="M70 20 Q82 14 80 2 Q74 14 66 16Z" fill="#f1e6cf"/>'],
 ['wizard','Wizard Hat','hat',650,'<path d="M26 31 Q48 26 74 31 L56 -2 Q50 -6 46 2Z" fill="#5b3cc4"/><circle cx="50" cy="16" r="2.5" fill="#ffe066"/><circle cx="58" cy="24" r="2" fill="#ffe066"/><circle cx="44" cy="25" r="1.8" fill="#ffe066"/><ellipse cx="50" cy="31" rx="28" ry="5" fill="#4a2fa3"/>'],
 ['crown','Golden Crown','hat',800,'<polygon points="29,31 29,11 40,22 50,4 60,22 71,11 71,31" fill="#ffc531" stroke="#c98a00" stroke-width="2"/><circle cx="50" cy="23" r="3.5" fill="#e0245e"/><circle cx="38" cy="27" r="2.5" fill="#2f8fd8"/><circle cx="62" cy="27" r="2.5" fill="#3fae5a"/>'],
 ['unicorn','Unicorn Horn','hat',900,'<polygon points="50,-4 44,24 56,24" fill="#fff4b8" stroke="#ffc531" stroke-width="1.5"/><path d="M45 18 L55 14 M46 11 L54 8" stroke="#ff8fb1" stroke-width="2"/>'],
 ['halo','Glowing Halo','hat',2000,'<ellipse cx="50" cy="12" rx="21" ry="6" fill="none" stroke="#fff3a6" stroke-width="7" opacity=".35"/><ellipse cx="50" cy="12" rx="21" ry="6" fill="none" stroke="#ffe066" stroke-width="3.5"/>'],
 ['bubble','Space Bubble','hat',2800,'<circle cx="50" cy="46" r="34" fill="#bfefff" fill-opacity=".25" stroke="#e8fbff" stroke-width="3"/><path d="M30 26 Q38 18 48 17" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 ['cloud','Storm Cloud','hat',3500,'<g fill="#fff"><circle cx="38" cy="14" r="10"/><circle cx="52" cy="10" r="12"/><circle cx="64" cy="16" r="9"/><rect x="30" y="14" width="40" height="10" rx="5"/></g><path d="M36 28 l-2 6 M50 28 l-2 6 M62 28 l-2 6" stroke="#5ff0ff" stroke-width="2"/>'],
 // face
 ['blush','Rosy Blush','face',60,'<ellipse cx="37" cy="54" rx="5" ry="3" fill="#ff8fb1" opacity=".8"/><ellipse cx="63" cy="54" rx="5" ry="3" fill="#ff8fb1" opacity=".8"/>'],
 ['nose','Clown Nose','face',70,'<circle cx="50" cy="53" r="5.5" fill="#e5232e"/><circle cx="48" cy="51" r="1.6" fill="#fff" opacity=".7"/>'],
 ['tongue','Silly Tongue','face',70,'<path d="M46 58 Q50 70 54 58Z" fill="#ff5f7a"/>'],
 ['eyepatch','Eyepatch','face',80,'<path d="M30 38 L70 50" stroke="#111" stroke-width="2"/><ellipse cx="57" cy="46" rx="7" ry="6" fill="#111"/>'],
 ['stache','Big Mustache','face',90,'<path d="M36 58 Q43 50 50 56 Q57 50 64 58 Q57 61 50 58 Q43 61 36 58Z" fill="#3a2414"/>'],
 ['nerd','Nerd Glasses','face',95,'<circle cx="42" cy="46" r="6.5" fill="none" stroke="#222" stroke-width="2.5"/><circle cx="58" cy="46" r="6.5" fill="none" stroke="#222" stroke-width="2.5"/><path d="M48.5 46 L51.5 46" stroke="#222" stroke-width="2.5"/><rect x="47" y="43" width="6" height="5" fill="#fff"/>'],
 ['glasses3d','3D Glasses','face',140,'<rect x="33" y="40" width="34" height="11" rx="2" fill="#fff"/><rect x="35" y="42" width="13" height="7" fill="#e5232e" fill-opacity=".85"/><rect x="52" y="42" width="13" height="7" fill="#2f8fd8" fill-opacity=".85"/>'],
 ['shades','Cool Shades','face',150,'<rect x="34" y="41" width="14" height="9" rx="3" fill="#111"/><rect x="52" y="41" width="14" height="9" rx="3" fill="#111"/><rect x="47" y="43" width="6" height="2" fill="#111"/><rect x="36" y="42" width="5" height="2" fill="#555"/>'],
 ['fangs','Vampire Fangs','face',160,'<polygon points="44.5,58 47.5,58 46,64" fill="#fff"/><polygon points="52.5,58 55.5,58 54,64" fill="#fff"/>'],
 ['goggles','Swim Goggles','face',180,'<rect x="24" y="43" width="52" height="4" fill="#2f8fd8"/><circle cx="42" cy="45" r="7" fill="#a6e6ff" fill-opacity=".6" stroke="#2f8fd8" stroke-width="3"/><circle cx="58" cy="45" r="7" fill="#a6e6ff" fill-opacity=".6" stroke="#2f8fd8" stroke-width="3"/>'],
 ['beard','Bushy Beard','face',190,'<path d="M33 54 Q34 76 50 80 Q66 76 67 54 Q60 62 50 62 Q40 62 33 54Z" fill="#5a3519"/><path d="M44 58 Q50 61 56 58" stroke="#f1dcc0" stroke-width="2" fill="none"/>'],
 ['heartglasses','Heart Glasses','face',210,heart(42,46)+heart(58,46)+'<path d="M48 44 L52 44" stroke="#ff3b6b" stroke-width="2"/>'],
 ['bandanamask','Bandit Mask','face',240,'<path d="M32 52 L68 52 L64 64 Q50 72 36 64Z" fill="#2f5fc4"/><circle cx="42" cy="58" r="1.5" fill="#fff"/><circle cx="56" cy="60" r="1.5" fill="#fff"/><circle cx="50" cy="64" r="1.5" fill="#fff"/>'],
 ['starglasses','Star Glasses','face',260,star(42,46,8)+star(58,46,8)],
 ['monocle','Fancy Monocle','face',300,'<circle cx="57" cy="46" r="7" fill="#dff6ff" fill-opacity=".4" stroke="#ffc531" stroke-width="2"/><path d="M63 50 Q66 62 62 72" stroke="#ffc531" stroke-width="1.2" fill="none"/>'],
 ['mask','Hero Mask','face',450,'<path d="M28 41 Q50 34 72 41 L69 51 Q50 45 31 51Z" fill="#2a59d6"/><ellipse cx="42" cy="45" rx="4" ry="3" fill="#fff"/><ellipse cx="58" cy="45" rx="4" ry="3" fill="#fff"/><circle cx="42" cy="45" r="1.6" fill="#111"/><circle cx="58" cy="45" r="1.6" fill="#111"/>'],
 ['pixel','Pixel Shades','face',550,'<g fill="#111"><rect x="32" y="41" width="36" height="3"/><rect x="34" y="44" width="12" height="3"/><rect x="54" y="44" width="12" height="3"/><rect x="36" y="47" width="8" height="3"/><rect x="56" y="47" width="8" height="3"/></g><rect x="36" y="44" width="3" height="3" fill="#fff"/><rect x="56" y="44" width="3" height="3" fill="#fff"/>'],
 ['visor','Lava Visor','face',700,'<path d="M30 40 L70 40 L67 50 L33 50Z" fill="#ff6a1f"/><path d="M33 42 L67 42" stroke="#ffd2a8" stroke-width="2"/>'],
 // neck
 ['scarf','Red Scarf','neck',85,'<path d="M30 68 Q50 78 70 68 L70 75 Q50 85 30 75Z" fill="#d94a3c"/><rect x="58" y="74" width="9" height="18" rx="2" fill="#b8352a"/>'],
 ['dogtag','Dog Tag','neck',95,'<path d="M36 66 Q50 80 64 66" stroke="#aaa" stroke-width="1.5" fill="none" stroke-dasharray="2 1"/><rect x="45" y="75" width="10" height="13" rx="3" fill="#cfd6dd" stroke="#8a939c"/>'],
 ['neckbandana','Neck Bandana','neck',110,'<path d="M32 68 L68 68 L50 88Z" fill="#e8c53a"/><circle cx="44" cy="72" r="1.5" fill="#fff"/><circle cx="56" cy="72" r="1.5" fill="#fff"/><circle cx="50" cy="79" r="1.5" fill="#fff"/>'],
 ['bowtie','Bow Tie','neck',120,'<path d="M50 74 L38 67 L38 81Z M50 74 L62 67 L62 81Z" fill="#d3202a"/><circle cx="50" cy="74" r="3.5" fill="#a0141c"/>'],
 ['necktie','Office Tie','neck',140,'<polygon points="46,70 54,70 52,74 48,74" fill="#2f5fc4"/><polygon points="48,74 52,74 56,94 50,99 44,94" fill="#2f5fc4"/>'],
 ['stripescarf','Striped Scarf','neck',150,'<path d="M30 68 Q50 78 70 68 L70 75 Q50 85 30 75Z" fill="#2f8fd8"/><path d="M38 71 L38 79 M50 74 L50 82 M62 71 L62 79" stroke="#fff" stroke-width="3"/><rect x="58" y="74" width="9" height="18" rx="2" fill="#2f8fd8"/><rect x="58" y="80" width="9" height="3" fill="#fff"/>'],
 ['bell','Bell Collar','neck',170,'<path d="M30 70 Q50 80 70 70" stroke="#d94a3c" stroke-width="5" fill="none"/><circle cx="50" cy="80" r="5" fill="#ffc531"/><rect x="49" y="80" width="2" height="4" fill="#8a5a00"/>'],
 ['lei','Flower Lei','neck',230,along(9,(x,y,i)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${['#ff7eb6','#ffd93b','#ff9a3b'][i%3]}"/>`)],
 ['ruff','Royal Ruff','neck',260,'<polygon points="28,68 34,76 40,70 45,79 50,71 55,79 60,70 66,76 72,68 66,82 34,82" fill="#fff" stroke="#ccc"/>'],
 ['pearls','Pearl Necklace','neck',360,along(11,(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#f6f1ea" stroke="#cfc6b8" stroke-width=".8"/>`)],
 ['chain','Gold Chain','neck',480,'<path d="M32 68 Q50 88 68 68" stroke="#ffc531" stroke-width="3.5" fill="none" stroke-dasharray="4 2"/><circle cx="50" cy="83" r="6" fill="#ffc531" stroke="#c98a00" stroke-width="1.5"/>'],
 ['medal','Champion Medal','neck',700,'<path d="M40 66 L50 82 L60 66" stroke="#2f8fd8" stroke-width="5" fill="none"/><circle cx="50" cy="86" r="8" fill="#ffc531" stroke="#c98a00" stroke-width="2"/><circle cx="50" cy="86" r="4" fill="none" stroke="#c98a00" stroke-width="1.5"/>']
];
/* ---- 100 more cosmetics ---- */
const F={
 beanie:(c,d)=>`<path d="M26 34 Q50 4 74 34Z" fill="${c}"/><rect x="24" y="29" width="52" height="9" rx="4" fill="${d}"/><circle cx="50" cy="11" r="6" fill="#fff"/>`,
 party:(c,d)=>`<polygon points="50,0 37,27 63,27" fill="${c}"/><path d="M44 13 L56 13 M41 20 L59 20" stroke="${d}" stroke-width="3"/><circle cx="50" cy="2" r="4" fill="${d}"/>`,
 top:(c,b)=>`<rect x="34" y="0" width="32" height="28" rx="3" fill="${c}"/><rect x="34" y="19" width="32" height="5" fill="${b}"/><rect x="23" y="25" width="54" height="7" rx="3" fill="${c}"/>`,
 crown:(c,s,g)=>`<polygon points="29,31 29,11 40,22 50,4 60,22 71,11 71,31" fill="${c}" stroke="${s}" stroke-width="2"/><circle cx="50" cy="23" r="3.5" fill="${g}"/><circle cx="38" cy="27" r="2.5" fill="${g}"/><circle cx="62" cy="27" r="2.5" fill="${g}"/>`,
 cowboy:(c,d)=>`<path d="M33 28 Q34 6 50 10 Q66 6 67 28Z" fill="${c}"/><rect x="34" y="21" width="32" height="5" fill="${d}"/><ellipse cx="50" cy="28" rx="38" ry="7" fill="${c}"/>`,
 bow:(c,d)=>`<path d="M50 18 L35 9 L35 27Z" fill="${c}"/><path d="M50 18 L65 9 L65 27Z" fill="${c}"/><circle cx="50" cy="18" r="4" fill="${d}"/>`,
 band:(c,d)=>`<rect x="25" y="28" width="50" height="8" rx="4" fill="${c}"/><rect x="25" y="31" width="50" height="2.5" fill="${d}"/>`,
 flower:(c,m)=>`<g transform="translate(66 22)"><circle r="5" cy="-6" fill="${c}"/><circle r="5" cx="6" fill="${c}"/><circle r="5" cy="6" fill="${c}"/><circle r="5" cx="-6" fill="${c}"/><circle r="4" fill="${m}"/></g>`,
 shades:c=>`<rect x="34" y="41" width="14" height="9" rx="3" fill="${c}"/><rect x="52" y="41" width="14" height="9" rx="3" fill="${c}"/><rect x="47" y="43" width="6" height="2" fill="${c}"/><rect x="36" y="42" width="5" height="2" fill="#fff" opacity=".45"/>`,
 goggles:(s,l)=>`<rect x="24" y="43" width="52" height="4" fill="${s}"/><circle cx="42" cy="45" r="7" fill="${l}" fill-opacity=".6" stroke="${s}" stroke-width="3"/><circle cx="58" cy="45" r="7" fill="${l}" fill-opacity=".6" stroke="${s}" stroke-width="3"/>`,
 scarf:(c,d)=>`<path d="M30 68 Q50 78 70 68 L70 75 Q50 85 30 75Z" fill="${c}"/><rect x="58" y="74" width="9" height="18" rx="2" fill="${d}"/>`,
 bowtie:(c,d)=>`<path d="M50 74 L38 67 L38 81Z M50 74 L62 67 L62 81Z" fill="${c}"/><circle cx="50" cy="74" r="3.5" fill="${d}"/>`,
 tie:c=>`<polygon points="46,70 54,70 52,74 48,74" fill="${c}"/><polygon points="48,74 52,74 56,94 50,99 44,94" fill="${c}"/>`,
 nband:c=>`<path d="M32 68 L68 68 L50 88Z" fill="${c}"/><circle cx="44" cy="72" r="1.5" fill="#fff"/><circle cx="56" cy="72" r="1.5" fill="#fff"/><circle cx="50" cy="79" r="1.5" fill="#fff"/>`,
 mask:c=>`<path d="M28 41 Q50 34 72 41 L69 51 Q50 45 31 51Z" fill="${c}"/><ellipse cx="42" cy="45" rx="4" ry="3" fill="#fff"/><ellipse cx="58" cy="45" rx="4" ry="3" fill="#fff"/><circle cx="42" cy="45" r="1.6" fill="#111"/><circle cx="58" cy="45" r="1.6" fill="#111"/>`,
 chain:(c,p)=>`<path d="M32 68 Q50 88 68 68" stroke="${c}" stroke-width="2.5" fill="none" stroke-dasharray="3 2"/>${p||''}`
};
const laurel=()=>[-70,-50,-30,-10,10,30,50,70].map(a=>{const r=a*Math.PI/180,x=(50+27*Math.sin(r)).toFixed(1),y=(46-27*Math.cos(r)).toFixed(1);return `<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#5cc46a" stroke="#2f7d3b" stroke-width="1" transform="rotate(${a+(a<0?-60:60)} ${x} ${y})"/>`}).join('');
const RAW2=[
 // colour families (54)
 ['beanie_blue','Blue Beanie','hat',85,F.beanie('#2f8fd8','#1f5f99')],['beanie_green','Green Beanie','hat',85,F.beanie('#3fae5a','#2a7a3e')],['beanie_yellow','Yellow Beanie','hat',85,F.beanie('#e8c53a','#c9a400')],
 ['beanie_purple','Purple Beanie','hat',95,F.beanie('#8e5bd6','#5b3cc4')],['beanie_pink','Pink Beanie','hat',95,F.beanie('#ee6fa8','#c04a85')],['beanie_black','Black Beanie','hat',120,F.beanie('#2a2a2a','#111')],
 ['cap_orange','Orange Cap','hat',90,cap('#f08a24','#b8661a')],['cap_purple','Purple Cap','hat',95,cap('#8e5bd6','#5b3cc4')],['cap_pink','Pink Cap','hat',95,cap('#ee6fa8','#c04a85')],['cap_white','White Cap','hat',130,cap('#f3f3f3','#c9c9c9')],['cap_gold','Golden Cap','hat',2600,cap('#ffc531','#c98a00')],
 ['party_blue','Blue Party Hat','hat',60,F.party('#2f8fd8','#fff')],['party_green','Green Party Hat','hat',60,F.party('#3fae5a','#ffe34d')],['party_purple','Purple Party Hat','hat',70,F.party('#8e5bd6','#5ff0ff')],['party_gold','Gold Party Hat','hat',480,F.party('#ffc531','#fff')],
 ['top_white','White Top Hat','hat',320,F.top('#f3f3f3','#2f8fd8')],['top_purple','Purple Top Hat','hat',340,F.top('#5b3cc4','#ffc531')],['top_gold','Golden Top Hat','hat',2900,F.top('#ffc531','#202020')],
 ['crown_silver','Silver Crown','hat',600,F.crown('#dfe6ee','#8a939c','#2f8fd8')],['crown_ruby','Ruby Crown','hat',1500,F.crown('#ffc531','#c98a00','#d3202a')],['crown_ice','Ice Crown','hat',3200,F.crown('#bff4ff','#5fb0d8','#ffffff')],
 ['cowboy_black','Black Cowboy Hat','hat',190,F.cowboy('#2a2a2a','#a8703a')],['cowboy_white','White Cowboy Hat','hat',220,F.cowboy('#f1e6cf','#5b3a1a')],
 ['bow_red','Red Bow','hat',85,F.bow('#d3202a','#a0141c')],['bow_blue','Blue Bow','hat',85,F.bow('#2f8fd8','#1f5f99')],['bow_purple','Purple Bow','hat',90,F.bow('#8e5bd6','#5b3cc4')],
 ['band_blue','Blue Sweatband','hat',65,F.band('#2f8fd8','#fff')],['band_green','Green Sweatband','hat',65,F.band('#3fae5a','#fff')],['band_black','Black Sweatband','hat',70,F.band('#222','#ff6a1f')],
 ['flower_blue','Blue Flower Clip','hat',75,F.flower('#5fb0ff','#fff')],['flower_yellow','Sunflower Clip','hat',80,F.flower('#ffd23f','#7a4b28')],['flower_white','Daisy Clip','hat',75,F.flower('#fff','#ffd23f')],
 ['shades_red','Red Shades','face',150,F.shades('#c0141c')],['shades_blue','Blue Shades','face',150,F.shades('#1f5f99')],['shades_white','White Shades','face',170,F.shades('#f3f3f3')],['shades_gold','Gold Shades','face',900,F.shades('#ffc531')],
 ['goggles_pink','Pink Goggles','face',180,F.goggles('#ee6fa8','#ffd6e8')],['goggles_green','Green Goggles','face',180,F.goggles('#3fae5a','#d6ffe0')],
 ['scarf_blue','Blue Scarf','neck',85,F.scarf('#2f8fd8','#1f5f99')],['scarf_green','Green Scarf','neck',85,F.scarf('#3fae5a','#2a7a3e')],['scarf_purple','Purple Scarf','neck',90,F.scarf('#8e5bd6','#5b3cc4')],['scarf_yellow','Yellow Scarf','neck',85,F.scarf('#e8c53a','#c9a400')],
 ['bowtie_blue','Blue Bow Tie','neck',120,F.bowtie('#2f8fd8','#1f5f99')],['bowtie_black','Black Bow Tie','neck',140,F.bowtie('#222','#000')],['bowtie_pink','Pink Bow Tie','neck',120,F.bowtie('#ee6fa8','#c04a85')],
 ['tie_red','Red Tie','neck',140,F.tie('#d3202a')],['tie_green','Green Tie','neck',140,F.tie('#3fae5a')],['tie_black','Black Tie','neck',160,F.tie('#222')],
 ['nband_red','Red Neck Bandana','neck',110,F.nband('#d3202a')],['nband_blue','Blue Neck Bandana','neck',110,F.nband('#2f5fc4')],['nband_black','Black Neck Bandana','neck',130,F.nband('#222')],
 ['mask_red','Red Hero Mask','face',450,F.mask('#d3202a')],['mask_green','Green Hero Mask','face',450,F.mask('#3fae5a')],['mask_black','Shadow Mask','face',480,F.mask('#1b1b1b')],
 // new hats (22)
 ['sprout','Little Sprout','hat',60,'<path d="M50 22 L50 10" stroke="#3a7a2a" stroke-width="3"/><ellipse cx="44" cy="9" rx="7" ry="4" fill="#5cc46a" transform="rotate(-25 44 9)"/><ellipse cx="56" cy="9" rx="7" ry="4" fill="#5cc46a" transform="rotate(25 56 9)"/>'],
 ['bearears','Bear Ears','hat',110,'<circle cx="31" cy="25" r="9" fill="#6b4a3a"/><circle cx="69" cy="25" r="9" fill="#6b4a3a"/><circle cx="31" cy="25" r="4.5" fill="#d9a88a"/><circle cx="69" cy="25" r="4.5" fill="#d9a88a"/>'],
 ['sailor','Sailor Hat','hat',110,'<path d="M30 30 Q30 18 50 18 Q70 18 70 30Z" fill="#fff"/><rect x="26" y="27" width="48" height="7" rx="3" fill="#fff" stroke="#2f5fc4" stroke-width="2"/>'],
 ['earmuffs','Earmuffs','hat',120,'<path d="M26 44 Q26 16 50 16 Q74 16 74 44" stroke="#ddd" stroke-width="3" fill="none"/><circle cx="24" cy="46" r="9" fill="#ee6fa8"/><circle cx="76" cy="46" r="9" fill="#ee6fa8"/>'],
 ['hardhat','Hard Hat','hat',130,'<path d="M27 32 Q27 10 50 10 Q73 10 73 32Z" fill="#ffc531"/><rect x="22" y="29" width="56" height="6" rx="3" fill="#e0a800"/><rect x="47" y="10" width="6" height="20" fill="#e0a800"/>'],
 ['fez','Fancy Fez','hat',140,'<polygon points="36,30 39,10 61,10 64,30" fill="#c0263a"/><path d="M50 10 Q60 14 62 26" stroke="#111" stroke-width="2" fill="none"/><circle cx="62" cy="27" r="3" fill="#111"/>'],
 ['cheese','Cheese Wedge','hat',150,'<polygon points="28,30 72,30 72,16 34,12" fill="#ffd23f"/><circle cx="46" cy="22" r="3" fill="#e0a800"/><circle cx="60" cy="18" r="2.5" fill="#e0a800"/><circle cx="64" cy="26" r="2" fill="#e0a800"/>'],
 ['comb','Chicken Comb','hat',160,'<path d="M40 24 Q38 10 44 8 Q46 2 52 6 Q58 2 60 10 Q66 12 62 24Z" fill="#e5232e"/>'],
 ['foxears','Fox Ears','hat',170,'<polygon points="28,32 30,4 46,24" fill="#f08a24"/><polygon points="72,32 70,4 54,24" fill="#f08a24"/><polygon points="31,26 32,12 40,23" fill="#fff"/><polygon points="69,26 68,12 60,23" fill="#fff"/>'],
 ['cookpot','Cooking Pot','hat',180,'<rect x="30" y="10" width="40" height="22" rx="4" fill="#9aa3ad"/><rect x="20" y="14" width="12" height="4" rx="2" fill="#555"/><rect x="68" y="14" width="12" height="4" rx="2" fill="#555"/><rect x="28" y="8" width="44" height="5" rx="2" fill="#7a8590"/>'],
 ['icecream','Ice Cream Scoop','hat',200,'<path d="M36 24 Q38 6 50 6 Q62 6 64 24 Q58 30 50 24 Q42 30 36 24Z" fill="#ffb6c9"/><circle cx="50" cy="3" r="3.5" fill="#d3202a"/><circle cx="44" cy="14" r="1.2" fill="#5ff0ff"/><circle cx="56" cy="12" r="1.2" fill="#ffd23f"/><circle cx="52" cy="19" r="1.2" fill="#3fae5a"/>'],
 ['elf','Elf Hat','hat',230,'<path d="M28 32 Q40 8 78 4 Q60 16 72 32Z" fill="#3fae5a"/><rect x="26" y="28" width="48" height="6" rx="3" fill="#d3202a"/><circle cx="78" cy="4" r="4" fill="#ffd23f"/>'],
 ['frog','Frog Hat','hat',240,'<path d="M26 34 Q50 8 74 34Z" fill="#5cc46a"/><circle cx="37" cy="18" r="9" fill="#5cc46a"/><circle cx="63" cy="18" r="9" fill="#5cc46a"/><circle cx="37" cy="17" r="5" fill="#fff"/><circle cx="63" cy="17" r="5" fill="#fff"/><circle cx="37" cy="17" r="2.5" fill="#111"/><circle cx="63" cy="17" r="2.5" fill="#111"/>'],
 ['sharkfin','Shark Fin','hat',300,'<path d="M38 26 Q50 -6 66 2 Q58 12 62 26Z" fill="#7a8a99"/><path d="M42 24 Q52 6 60 6" stroke="#9fb0bf" stroke-width="2" fill="none"/>'],
 ['jester','Jester Hat','hat',330,'<path d="M28 32 Q30 14 50 14 Q70 14 72 32Z" fill="#8e5bd6"/><path d="M34 20 Q20 10 18 22" stroke="#d94a3c" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M66 20 Q80 10 82 22" stroke="#e8c53a" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="18" cy="24" r="4" fill="#ffd23f"/><circle cx="82" cy="24" r="4" fill="#ffd23f"/><circle cx="50" cy="11" r="4" fill="#ffd23f"/>'],
 ['dino','Dino Spikes','hat',340,'<polygon points="30,32 32,22 38,26 40,12 46,22 50,4 54,22 60,12 62,26 68,22 70,32" fill="#3fae5a" stroke="#2a7a3e" stroke-width="1.5"/>'],
 ['cake','Birthday Cake Hat','hat',380,'<rect x="32" y="14" width="36" height="16" rx="3" fill="#f6d1e0"/><rect x="32" y="14" width="36" height="5" fill="#fff"/><rect x="48" y="2" width="4" height="12" fill="#2f8fd8"/><path d="M50 -5 Q53 -1 50 2 Q47 -1 50 -5Z" fill="#ffb31a"/>'],
 ['sombrero','Sombrero','hat',420,'<ellipse cx="50" cy="30" rx="46" ry="8" fill="#e8c53a"/><path d="M36 30 Q38 6 50 6 Q62 6 64 30Z" fill="#e8c53a"/><path d="M37 24 Q50 20 63 24" stroke="#d94a3c" stroke-width="4" fill="none"/><path d="M8 30 Q50 42 92 30" stroke="#d94a3c" stroke-width="2" fill="none"/>'],
 ['laurel','Laurel Wreath','hat',520,laurel()],
 ['witch','Witch Hat','hat',560,'<ellipse cx="50" cy="30" rx="34" ry="6" fill="#222"/><path d="M34 30 L52 -6 Q56 -4 58 2 L66 30Z" fill="#2a2a2a"/><rect x="35" y="23" width="30" height="5" fill="#8e5bd6"/>'],
 ['tiara','Sparkle Tiara','hat',600,'<path d="M30 28 Q50 20 70 28" stroke="#dfe6ee" stroke-width="3" fill="none"/><polygon points="44,24 50,8 56,24" fill="#dfe6ee"/><polygon points="34,26 38,16 42,25" fill="#dfe6ee"/><polygon points="58,25 62,16 66,26" fill="#dfe6ee"/><circle cx="50" cy="18" r="3" fill="#ee6fa8"/>'],
 ['alien','Alien Antennae','hat',2700,'<path d="M40 24 Q34 10 28 4" stroke="#5fe07a" stroke-width="3" fill="none"/><path d="M60 24 Q66 10 72 4" stroke="#5fe07a" stroke-width="3" fill="none"/><circle cx="28" cy="4" r="5" fill="#b4ff6a"/><circle cx="72" cy="4" r="5" fill="#b4ff6a"/>'],
 // new faces (12)
 ['freckles','Freckles','face',55,'<g fill="#a0603a"><circle cx="36" cy="53" r="1.2"/><circle cx="39" cy="55" r="1.2"/><circle cx="35" cy="57" r="1.2"/><circle cx="64" cy="53" r="1.2"/><circle cx="61" cy="55" r="1.2"/><circle cx="65" cy="57" r="1.2"/></g>'],
 ['whiskers','Cat Whiskers','face',65,'<path d="M28 52 L40 54 M28 57 L40 57 M72 52 L60 54 M72 57 L60 57" stroke="#333" stroke-width="1.5"/><circle cx="50" cy="52" r="3" fill="#ff8fb1"/>'],
 ['unibrow','Mega Unibrow','face',70,'<path d="M37 40 Q43 36 50 40 Q57 36 63 40" stroke="#2a1a0c" stroke-width="3.5" fill="none"/>'],
 ['pignose','Piggy Nose','face',75,'<ellipse cx="50" cy="53" rx="7" ry="5" fill="#ff9fb6"/><circle cx="47.5" cy="53" r="1.5" fill="#a04060"/><circle cx="52.5" cy="53" r="1.5" fill="#a04060"/>'],
 ['dognose','Puppy Nose','face',75,'<ellipse cx="50" cy="52" rx="6" ry="4" fill="#1b1b1b"/><path d="M50 56 V58" stroke="#1b1b1b" stroke-width="2"/><ellipse cx="48" cy="51" rx="1.5" ry="1" fill="#fff" opacity=".5"/>'],
 ['sleepy','Sleepy Eyes','face',85,'<path d="M39.5 46 A3.6 3.6 0 0 1 46.5 46Z" fill="#c9b49a"/><path d="M53.5 46 A3.6 3.6 0 0 1 60.5 46Z" fill="#c9b49a"/><text x="66" y="32" font-size="10" font-weight="900" fill="#fff" font-family="sans-serif">z</text><text x="72" y="25" font-size="7" font-weight="900" fill="#fff" font-family="sans-serif">z</text>'],
 ['goatee','Goatee','face',100,'<path d="M45 62 Q50 72 55 62Z" fill="#3a2414"/>'],
 ['warpaint','Face Paint','face',130,'<path d="M32 50 L41 50 M32 54 L41 54 M59 50 L68 50 M59 54 L68 54" stroke="#d3202a" stroke-width="2.5"/>'],
 ['handlebar','Handlebar Mustache','face',190,'<path d="M50 56 Q42 52 36 56 Q32 58 30 52 Q32 60 40 59 Q46 58 50 57 Q54 58 60 59 Q68 60 70 52 Q68 58 64 56 Q58 52 50 56Z" fill="#2a1a0c"/>'],
 ['skigoggles','Ski Goggles','face',240,'<rect x="24" y="42" width="52" height="4" fill="#d94a3c"/><rect x="31" y="38" width="38" height="14" rx="7" fill="#ff9a3b" stroke="#fff" stroke-width="2"/><path d="M36 42 Q44 40 48 44" stroke="#fff" stroke-width="1.5" fill="none" opacity=".7"/>'],
 ['aviators','Aviator Glasses','face',290,'<path d="M35 42 H48 Q48 52 41 52 Q35 52 35 44Z" fill="#4a3a1a" stroke="#ffc531" stroke-width="1.5"/><path d="M52 42 H65 V44 Q65 52 59 52 Q52 52 52 42Z" fill="#4a3a1a" stroke="#ffc531" stroke-width="1.5"/><path d="M48 43 H52" stroke="#ffc531" stroke-width="1.5"/>'],
 ['vr','VR Headset','face',1800,'<rect x="28" y="38" width="44" height="17" rx="6" fill="#2a2a2a"/><rect x="31" y="41" width="38" height="11" rx="4" fill="#5ff0ff" fill-opacity=".85"/><rect x="20" y="43" width="9" height="5" fill="#2a2a2a"/><rect x="71" y="43" width="9" height="5" fill="#2a2a2a"/><circle cx="64" cy="44" r="1.5" fill="#fff"/>'],
 // new neck (12)
 ['lanyard','Staff Lanyard','neck',90,'<path d="M38 66 L46 84 M62 66 L54 84" stroke="#2f8fd8" stroke-width="3"/><rect x="43" y="82" width="14" height="12" rx="2" fill="#fff" stroke="#aaa"/><rect x="45" y="85" width="10" height="2" fill="#2f8fd8"/>'],
 ['whistle','Coach Whistle','neck',95,'<path d="M38 66 Q50 82 62 66" stroke="#d94a3c" stroke-width="2" fill="none"/><rect x="44" y="78" width="12" height="7" rx="3" fill="#c0c7cf"/><circle cx="56" cy="81.5" r="4" fill="#c0c7cf"/>'],
 ['heartneck','Heart Necklace','neck',130,F.chain('#e6e6e6','<path d="M50 88 L44 82 Q42 78 46 77 Q49 77 50 80 Q51 77 54 77 Q58 78 56 82Z" fill="#ff3b6b"/>')],
 ['bananeck','Banana Necklace','neck',160,along(5,(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3" fill="#ffd93b" stroke="#c9a400"/>`)],
 ['shells','Shell Necklace','neck',190,along(7,(x,y,i)=>`<path d="M${x-3.5} ${+y+2} A3.5 3.5 0 0 1 ${+x+3.5} ${+y+2}Z" fill="${i%2?'#ffd6e0':'#fff4e6'}" stroke="#d9b8a0" stroke-width=".6"/>`)],
 ['camera','Neck Camera','neck',260,'<path d="M34 66 Q50 80 66 66" stroke="#333" stroke-width="2.5" fill="none"/><rect x="40" y="76" width="20" height="13" rx="2" fill="#222"/><circle cx="50" cy="82.5" r="4.5" fill="#5f7fa0" stroke="#999" stroke-width="1.5"/><rect x="54" y="74" width="4" height="3" fill="#222"/>'],
 ['boa','Feather Boa','neck',280,along(11,(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="#ff7eb6" opacity=".9"/>`)],
 ['silverchain','Silver Chain','neck',300,'<path d="M32 68 Q50 88 68 68" stroke="#dfe6ee" stroke-width="3.5" fill="none" stroke-dasharray="4 2"/><circle cx="50" cy="83" r="5" fill="#dfe6ee" stroke="#8a939c" stroke-width="1.5"/>'],
 ['neckphones','Neck Headphones','neck',310,'<path d="M30 70 Q50 86 70 70" stroke="#222" stroke-width="4" fill="none"/><rect x="23" y="63" width="10" height="15" rx="4" fill="#2f8fd8"/><rect x="67" y="63" width="10" height="15" rx="4" fill="#2f8fd8"/>'],
 ['spikes','Spiky Choker','neck',340,'<path d="M31 69 Q50 79 69 69" stroke="#222" stroke-width="5" fill="none"/>'+[36,43,50,57,64].map(x=>`<polygon points="${x-2.5},${x===50?74:x===43||x===57?73:71} ${x+2.5},${x===50?74:x===43||x===57?73:71} ${x},${(x===50?74:x===43||x===57?73:71)+6}" fill="#c0c7cf"/>`).join('')],
 ['clover','Lucky Clover','neck',450,F.chain('#ffc531','<g fill="#3fae5a"><circle cx="47" cy="81" r="3.5"/><circle cx="53" cy="81" r="3.5"/><circle cx="47" cy="87" r="3.5"/><circle cx="53" cy="87" r="3.5"/></g>')],
 ['roxpend','Shiny Rox Pendant','neck',2400,F.chain('#ffc531','<polygon points="50,76 58,82 55,93 45,93 42,82" fill="#5ff0ff" stroke="#1aa9c9" stroke-width="1.5"/><polygon points="50,76 53,82 50,93 47,82" fill="#e6feff" opacity=".7"/>')]
];
RAW.push(...RAW2);

const COS=RAW.map(([id,n,s,p,g])=>({id,n,s,p,g,r:tierOfPrice(p)}));
const CM=Object.fromEntries(COS.map(c=>[c.id,c]));
const SLOTS=['hat','face','neck'];
const SLOTN={hat:'Hats',face:'Face',neck:'Neck'};

/* limited drops: same 4 for everyone each UTC day */
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function drops(){
  const day=Math.floor(Date.now()/864e5),r=rng(day*7919),pool=COS.filter(c=>c.r!=='prismatic'),out=[];
  while(out.length<4){const c=pool[Math.floor(r()*pool.length)];if(out.some(o=>o.cid===c.id))continue;
    const ok=TIERS.filter(t=>t.i>=2&&TI[t.k].i>TI[c.r].i).map(t=>t.k);const v=ok[Math.min(ok.length-1,Math.floor(r()*r()*ok.length*1.4))]||'prismatic';
    out.push({cid:c.id,v,price:Math.round(c.p*TI[v].mult/5)*5})}
  return{list:out,ends:(day+1)*864e5};
}

/* helpers */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const safeColor=c=>COLORS.includes(c)||c===ICON_COL?c:COLORS[0];
const rx=n=>`<span class="rx">${ROX}${Number(n)||0}</span>`;
const validV=v=>v&&TI[v]&&TI[v].i>=2?v:null;
const itTier=it=>validV(it?.v)||CM[it?.cid]?.r||'bronze';
const itName=it=>(validV(it?.v)?TI[it.v].n+' ':'')+(CM[it?.cid]?.n||'Unknown item');
const tchip=k=>`<span class="t t-${k}">${TI[k].n}</span>`;
function cosG(it){if(!it||!CM[it.cid])return '';const v=validV(it.v)||(CM[it.cid].r==='prismatic'?'prismatic':null);return `<g${v?` filter="url(#fx-${v})"`:''}>${CM[it.cid].g}</g>`}
function monke(color,hat,face,neck,cls=''){
  color=safeColor(color);
  return `<svg class="${cls}" viewBox="0 -4 100 108" aria-hidden="true">
  <ellipse cx="50" cy="100" rx="30" ry="5" fill="#000" opacity=".25"/>
  <path d="M18 98 Q14 70 30 66 L70 66 Q86 70 82 98Z" fill="${color}"/>
  <path d="M30 66 Q16 78 12 96 M70 66 Q84 78 88 96" stroke="${color}" stroke-width="11" stroke-linecap="round" fill="none"/>
  <circle cx="50" cy="46" r="25" fill="${color}"/>
  <path d="M30 40 Q50 30 70 40" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>
  <ellipse cx="50" cy="52" rx="17" ry="14" fill="#f1dcc0"/>
  <circle cx="43" cy="46" r="3.2" fill="#1b1b1b"/><circle cx="57" cy="46" r="3.2" fill="#1b1b1b"/>
  <circle cx="44" cy="45" r="1" fill="#fff"/><circle cx="58" cy="45" r="1" fill="#fff"/>
  <path d="M45 58 Q50 62 55 58" stroke="#5a3519" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${cosG(neck)}${cosG(face)}${cosG(hat)}</svg>`;
}
const one=(it,cls='pv')=>{const s=CM[it?.cid]?.s;return monke(ICON_COL,s==='hat'?it:null,s==='face'?it:null,s==='neck'?it:null,cls)};

/* ================= state ================= */
const DEV_NAME='Plain';
const BADGES=[
 {k:'dev',n:'DEV',c:'b-dev',full:'Developer',ic:'<path d="M14 3a4 4 0 0 0-5 5L3 14l3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z" fill="currentColor"/>'},
 {k:'bot',n:'BOT',c:'b-bot',full:'Bot',ic:'<rect x="3" y="6" width="14" height="11" rx="3" fill="currentColor"/><rect x="9" y="1" width="2" height="5" fill="currentColor"/><circle cx="7.5" cy="11" r="1.6" fill="#5f7fa0"/><circle cx="12.5" cy="11" r="1.6" fill="#5f7fa0"/>'},
 {k:'staff',n:'STAFF',c:'b-staff',full:'Staff',ic:'<path d="M10 1 L18 4 V10 Q18 16 10 19 Q2 16 2 10 V4Z" fill="currentColor"/>'},
 {k:'seller',n:'SELLER',c:'b-sell',full:'Seller',ic:'<path d="M2 9 L9 2 H17 V10 L10 17Z" fill="currentColor"/><circle cx="13.5" cy="5.5" r="1.6" fill="#3fae5a"/>'},
 {k:'og',n:'OG',c:'b-og',full:'OG',ic:'<path d="M3 15h14l-1-9-4 4-2-6-2 6-4-4z" fill="currentColor"/>'},
 {k:'verified',n:'',c:'b-ver',full:'Verified',ic:'<path d="M4 10l4 4 8-8" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>'}];
let db=null,userNS=null,room=null,dict=null,tts=null,me=null,isDev=false;
let P={},I={},T=[],B={},S={},K={},BN={},KI={},G={},SP={},AU={};
const loaded={p:false,i:false,t:false,b:false,g:false,sp:false};
let myEmail='',offline=false,tab='play',shopF='all',shopQ='',mkt='auctions',mk='all',mkSort='rox',busy=false,spinning=false;
let tr={to:'',give:new Set(),get:new Set()};
let au={item:''},devTo='',devBadgeSet=false;
let peers=[],inHang=false,talking=false,readAloud=false,msgs=[],lastSay=0,saidAt={},hangJoinedAt=0;
let kLocal={},kPend={},kTimer=0,gameOn=false;
const $=id=>document.getElementById(id);
const view=$('view');
const myP=()=>P[me];
const owned=uid=>Object.entries(I).filter(([,v])=>v.owner===uid).map(([id,v])=>({id,...v}));
const eqIt=(p,slot)=>{const iid=p?.equipped?.[slot];const it=iid&&I[iid];return it&&it.owner===p.uid?it:null};
const av=(p,cls='')=>monke(p?.color,eqIt(p,'hat'),eqIt(p,'face'),eqIt(p,'neck'),cls);
const isDevBadge=uid=>B[uid]?.dev===true;
const banOf=uid=>{const b=BN[uid];return b&&(b.until===-1||b.until>Date.now())?b:null};
const kickOf=uid=>{const k=KI[uid];return k&&k.until>Date.now()?k:null};
const locked=()=>new Set(Object.values(AU).filter(a=>a.status==='live').map(a=>a.item));
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>{t.style.opacity=0;setTimeout(()=>t.remove(),300)},2400)}
const COLL=[10,50,100,250,500,750,1000,1250,1500,1750,2000,2250,2500,2750,3000];
const COLLT=['bronze','bronze','silver','silver','gold','gold','platinum','platinum','platinum','diamond','diamond','diamond','diamond','prismatic','prismatic'];
let IC={},SOLD={};const SELL_GOAL=15;
const TAG='<path d="M2 9 L9 2 H17 V10 L10 17Z" fill="currentColor"/><circle cx="13.5" cy="5.5" r="1.6" fill="#3fae5a"/>';
function collector(uid){const n=IC[uid]|0;let i=-1;for(let j=0;j<COLL.length;j++)if(n>=COLL[j])i=j;return{n,i,label:i<0?'NEW':String(COLL[i]),tier:i<0?null:COLLT[i],next:COLL[i+1]||null}}
const BOX='<path d="M2 6 L10 2 L18 6 V15 L10 19 L2 15Z M2 6 L10 10 L18 6 M10 10 V19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>';
function badges(uid){const b=B[uid]||{};const on=BADGES.filter(x=>x.k!=='seller'&&b[x.k]===true);
  let h=on.map(x=>`<i class="${x.c}" title="${x.full}"><svg viewBox="0 0 20 20">${x.ic}</svg>${x.n}</i>`).join('');
  if((SOLD[uid]|0)>=SELL_GOAL||b.seller===true)h+=`<i class="b-sell" title="Seller: sold ${SOLD[uid]|0} cosmetics"><svg viewBox="0 0 20 20">${TAG}</svg>SELLER</i>`;
  if(P[uid]){const c=collector(uid);h+=`<i class="${c.tier?'t-'+c.tier:'b-new'}" title="Collector: ${c.n} cosmetics"><svg viewBox="0 0 20 20">${BOX}</svg>${c.label}</i>`}
  return h?`<span class="bdg">${h}</span>`:''}
const isStaffMe=()=>!!(me&&B[me]?.staff===true);
const canMod=()=>isDev||isStaffMe();
const nm=uid=>esc(P[uid]?.name||'A monke')+badges(uid);
const fmtLeft=ms=>{if(ms<=0)return 'ended';const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);return d?`${d}d ${h}h`:h?`${h}h ${m}m`:`${m}m ${s%60}s`};
function nameErr(n,uid){
  n=(n||'').trim();
  if(n.length<3)return 'Names need at least 3 characters';
  if(n.length>16)return 'Max 16 characters';
  if(!/^[A-Za-z0-9_ ]+$/.test(n))return 'Only letters, numbers, spaces and _';
  if(n.toLowerCase()===DEV_NAME.toLowerCase()&&!isDev&&!devOpen)return 'That name belongs to the developer';
  if(Object.values(P).some(p=>p.uid!==uid&&String(p.name).trim().toLowerCase()===n.toLowerCase()))return 'Someone already has that name';
  return '';
}
/* social stats */
function stats(){
  const fol={},kud={};
  for(const [uid,s] of Object.entries(S))for(const t of (Array.isArray(s.list)?s.list:[]))fol[t]=(fol[t]|0)+1;
  for(const [uid,k] of Object.entries(K)){const to=uid===me?{...k.to,...kLocal}:k.to||{};for(const [t,n] of Object.entries(to))kud[t]=(kud[t]|0)+Math.min(1000,Number(n)||0)}
  if(!K[me])for(const [t,n] of Object.entries(kLocal))kud[t]=(kud[t]|0)+n;
  for(const [u,b] of Object.entries(B)){fol[u]=(fol[u]|0)+Math.max(0,Number(b.bonusSubs)||0);kud[u]=(kud[u]|0)+Math.max(0,Number(b.bonusKudos)||0)}
  return{fol,kud};
}
const kGiven=uid=>Math.min(1000,(kLocal[uid]|0));
const mySubs=()=>Array.isArray(S[me]?.list)?S[me].list:[];
const hangers=()=>peers.filter(p=>p.hang&&P[p.uid]);
const onlineSet=()=>new Set(peers.map(p=>p.uid));

/* ================= header + tabs ================= */
const TABS=[
 ['play','Play','<path d="M7 4l13 8-13 8z" fill="currentColor"/>'],
 ['shop','Shop','<path d="M4 8h16l-1.5 12h-13zM8 8a4 4 0 0 1 8 0" stroke="currentColor" stroke-width="2.2" fill="none"/>'],
 ['market','Market','<path d="M3 10l9-6 9 6M5 10v9h14v-9M10 19v-5h4v5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linejoin="round"/>'],
 ['hang','Hangout','<path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>'],
 ['monkes','Monkes','<circle cx="8" cy="9" r="3.2" fill="currentColor"/><circle cx="16.5" cy="9" r="3.2" fill="currentColor"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M12 20c.5-3 2.5-5.5 4.5-5.5S22 17 22 20" fill="currentColor"/>']];
function renderTabs(){
  const inc=T.filter(t=>t.to===me&&t.status==='open').length;
  const hc=hangers().length;
  $('tabs').innerHTML=TABS.map(([k,l,ic])=>`<button data-tab="${k}" class="${tab===k||(k==='market'&&tab==='market')?'on':''}" aria-label="${l}"><svg viewBox="0 0 24 24">${ic}</svg>${l}${k==='market'&&inc?`<span class="dot">${inc}</span>`:''}${k==='hang'&&hc?`<span class="dot" style="background:#5fe07a">${hc}</span>`:''}</button>`).join('');
}
function renderHeader(){
  const p=myP();
  $('hDev').style.display=canMod()&&p?'grid':'none';$('hDev').style.background=isDev?'':'#8e5bd6';$('hDev').setAttribute('aria-label',isDev?'Developer menu':'Staff tools');
  if(p){$('hAv').innerHTML=av(p);$('hName').innerHTML=esc(p.name||'Monke')+badges(me);$('hSub').textContent=peers.filter(x=>P[x.uid]).length+' online · '+Object.keys(P).length+' monkes';$('hBal').innerHTML=ROX+(p.rox|0)}
  else{$('hAv').innerHTML=monke('#6b4a3a');$('hBal').innerHTML=ROX+'0';$('hSub').textContent=offline?'Offline practice mode':'Loading the treehouse…'}
}

/* ================= PLAY + WHEEL ================= */
let playCat='all';
let wheel={mode:'all',sel:new Set(),amt:'250'},wheelRot=0,wheelShow=null,seenSpins=null;
const WCOL=['#ff6a1f','#2f8fd8','#3fae5a','#e8c53a','#8e5bd6','#ee6fa8','#1aa9c9','#d94a3c'];
function wheelEntrants(){
  const ok=p=>p&&!banOf(p.uid)&&p.bot!==true;
  if(wheel.mode==='hang')return hangers().map(h=>h.uid).filter(u=>ok(P[u]));
  if(wheel.mode==='custom')return [...wheel.sel].filter(u=>ok(P[u]));
  return Object.values(P).filter(ok).map(p=>p.uid);
}
function wheelSVG(ents,rot){
  const n=Math.max(1,ents.length),st=360/n,R=100;
  const pt=a=>[(R*Math.sin(a*Math.PI/180)).toFixed(2),(-R*Math.cos(a*Math.PI/180)).toFixed(2)];
  const segs=ents.length?ents.map((u,i)=>{const a0=i*st,a1=a0+st,[x0,y0]=pt(a0),[x1,y1]=pt(a1),m=a0+st/2;
    const name=String(P[u]?.name||'?').slice(0,n>14?6:10);
    return (n===1?`<circle r="${R}" fill="${WCOL[0]}"/>`:`<path d="M0 0 L${x0} ${y0} A${R} ${R} 0 ${st>180?1:0} 1 ${x1} ${y1}Z" fill="${WCOL[i%WCOL.length]}" stroke="#0f2a1c" stroke-width="1"/>`)+
      `<text transform="rotate(${m-90}) translate(${n===1?0:58} 0)" text-anchor="middle" dominant-baseline="middle" font-family="Nunito" font-weight="900" font-size="${n>16?7:n>8?9:12}" fill="#120a04">${esc(name)}</text>`}).join(''):`<circle r="${R}" fill="#244d34"/><text text-anchor="middle" font-family="Nunito" font-weight="900" font-size="12" fill="#a9c2ae">No players</text>`;
  return `<svg viewBox="-112 -118 224 232"><circle r="108" fill="#5a3519"/><g id="wheelG" style="transform:rotate(${rot}deg)">${segs}</g><circle r="14" fill="#f3f7ee" stroke="#5a3519" stroke-width="4"/><polygon points="-11,-116 11,-116 0,-92" fill="#fff" stroke="#3d220e" stroke-width="3"/></svg>`;
}
function vWheel(){
  const last=Object.entries(SP).map(([id,s])=>({id,...s})).filter(s=>isDevBadge(s.by)).sort((a,b)=>b.at-a.at)[0];
  const canSpin=isDevBadge(me)&&myP();
  const ents=wheelShow?wheelShow.entrants:canSpin?wheelEntrants():(last?.entrants||Object.keys(P));
  const others=Object.values(P).filter(p=>!banOf(p.uid)).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  return `<section class="sec" id="wheelSec"><h2>Rox Wheel</h2><p class="lede">Developers spin it and the winner gets shiny rox. Everyone sees the spin live.</p>
  <div class="card"><div class="wheel">${wheelSVG(ents.filter(u=>P[u]),wheelRot)}</div>
  ${last?`<p style="text-align:center;margin:0">Last spin: <b>${nm(last.winner)}</b> won ${rx(last.amount)} <span style="color:var(--mute)">(spun by ${nm(last.by)})</span></p>`:'<p class="empty" style="padding:0">No spins yet.</p>'}
  ${canSpin?`<div style="border-top:2px solid var(--line);margin-top:12px;padding-top:4px">
   <label class="lb">Who's on the wheel</label><div class="sub">${[['all','All players'],['hang','In Hangout now'],['custom','Pick players']].map(([k,l])=>`<button data-wm="${k}" class="${wheel.mode===k?'on':''}">${l}</button>`).join('')}</div>
   ${wheel.mode==='custom'?`<div class="tgl">${others.map(p=>`<button data-wsel="${esc(p.uid)}" class="${wheel.sel.has(p.uid)?'on':''}">${esc(p.name)}</button>`).join('')}</div>`:''}
   <label class="lb" for="wAmt">Prize</label><div class="row nw"><input type="text" inputmode="numeric" id="wAmt" value="${esc(wheel.amt)}"><button class="btn" id="wSpin" ${spinning||!wheelEntrants().length?'disabled':''}>Spin!</button></div>
   <p style="font-size:13px;color:var(--mute);margin:8px 0 0">${wheelEntrants().length} on the wheel. Banned players are left off.</p></div>`:'<p style="font-size:13px;color:var(--mute);text-align:center;margin:10px 0 0">Only players with the DEV badge can spin.</p>'}
  </div></section>`;
}
function vPlay(){
  const p=myP();const list=GAMES.filter(g=>playCat==='all'||g.cat===playCat);
  return `<div class="hero">${av(p)}</div><div class="stump"></div>
  <section class="sec"><h2>Earn shiny rox</h2><p class="lede">${GAMES.length} minigames. Play one, collect your rox, then hit the shop.</p>
  <div class="sub">${CATS.map(([k,l])=>`<button data-pc="${k}" class="${playCat===k?'on':''}">${l}${k==='all'?' ('+GAMES.length+')':''}</button>`).join('')}</div>
  <div class="games">${list.map(g=>`<button class="game" data-game="${g.k}"><span class="ic" style="background:${g.bg}"><svg viewBox="0 0 100 100">${g.ic}</svg></span><span class="gt"><h3>${esc(g.n)}</h3><span class="meta"><span>Up to ${rx(g.cap)}</span>${(p?.best?.[g.k])|0?`<span>Best ${(p.best[g.k])|0}</span>`:''}</span></span></button>`).join('')}</div></section>${vWheel()}`;
}
async function doSpin(){
  const ents=wheelEntrants().slice(0,40),amt=parseInt($('wAmt').value,10);
  if(!ents.length)return toast('Nobody on the wheel');if(!(amt>0))return toast('Type a prize amount');
  if(busy)return;busy=true;
  const win=ents[Math.floor(Math.random()*ents.length)],id=rid(),at=Date.now();
  try{await db.doc('spins/'+id).set({by:me,entrants:ents,winner:win,amount:amt,at});
    await db.doc('grants/'+rid()).set({to:win,from:me,amount:amt,reason:'wheel',spin:id,at,claimed:false})}
  catch(e){toast('Could not spin. Try again.')}
  busy=false;
}
function animateSpin(s){
  const ents=(Array.isArray(s.entrants)?s.entrants:[]).filter(u=>P[u]);const idx=ents.indexOf(s.winner);if(idx<0)return;
  spinning=true;wheelShow={entrants:ents};
  const st=360/ents.length,center=idx*st+st/2,cur=((wheelRot%360)+360)%360;
  const target=wheelRot+360*5+((360-center-cur)%360+360)%360;
  if(tab!=='play'){setTimeout(()=>{spinning=false;wheelRot+=0;toast('Wheel: '+(s.winner===me?'You':P[s.winner]?.name||'Someone')+' won '+s.amount+' shiny rox!');claimGrants()},300);spinning=true;wheelShow=null;return}
  renderNow();
  const sec=$('wheelSec');sec&&sec.scrollIntoView({behavior:'smooth',block:'center'});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const g=$('wheelG');if(g){g.style.transition='transform 4.6s cubic-bezier(.15,.7,.12,1)';g.style.transform=`rotate(${target}deg)`}}));
  wheelRot=target;
  setTimeout(()=>{spinning=false;wheelShow=null;toast((s.winner===me?'You':P[s.winner]?.name||'Someone')+' won '+s.amount+' shiny rox!');render();claimGrants()},4900);
}

/* ================= SHOP ================= */
function vShop(){
  const p=myP();const mine=owned(me);const dr=drops();
  const q=shopQ.trim().toLowerCase();const list=COS.filter(c=>(shopF==='all'||c.s===shopF||c.r===shopF)&&(!q||c.n.toLowerCase().includes(q)));
  const card=(it,price)=>{const n=mine.filter(i=>i.cid===it.cid&&(validV(i.v)||null)===(validV(it.v)||null)).length;const can=p&&(p.rox|0)>=price;const c=CM[it.cid];
    return `<div class="item">${n?`<span class="own">×${n}</span>`:''}${monke(p?.color||'#6b4a3a',c.s==='hat'?it:null,c.s==='face'?it:null,c.s==='neck'?it:null,'pv')}<b>${esc(itName(it))}</b>${tchip(itTier(it))}<button class="btn" data-buy="${it.cid}" data-bv="${it.v||''}" data-bp="${price}" ${can?'':'disabled'}>${rx(price)}</button></div>`};
  return `<section class="sec"><h2>Cosmetic shop</h2><p class="lede">${COS.length} cosmetics. Every buy is a real item you can wear, trade or auction.</p>
  <div class="card" style="border-color:#b07cff"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Limited drops</h3><span class="t t-prismatic">Ends in <span id="cd" data-end="${dr.ends}">${fmtLeft(dr.ends-Date.now())}</span></span></div>
  <p style="color:var(--mute);font-size:14px;margin:4px 0 10px">Special rarity variants. Gone when the timer hits zero, new ones every day.</p>
  <div class="grid">${dr.list.map(d=>card({cid:d.cid,v:d.v},d.price)).join('')}</div></div>
  <div class="sub">${[['all','All'],['hat','Hats'],['face','Face'],['neck','Neck'],...TIERS.map(t=>[t.k,t.n])].map(([k,l])=>`<button data-sf="${k}" class="${shopF===k?'on':''}">${l}</button>`).join('')}</div>
  <input type="text" id="shopQ" placeholder="Search ${COS.length} cosmetics" value="${esc(shopQ)}" style="margin-bottom:12px" aria-label="Search cosmetics">
  <p style="color:var(--mute);font-size:13px;margin:-4px 0 10px">${list.length} shown</p>
  ${list.length?`<div class="grid">${list.map(c=>card({cid:c.id},c.p)).join('')}</div>`:'<p class="empty">No cosmetics match.</p>'}</section>`;
}
async function buy(cid,v,price){
  const c=CM[cid],p=myP();if(!c||!p||busy)return;
  v=validV(v);
  if(v){const d=drops().list.find(x=>x.cid===cid&&x.v===v);if(!d)return toast('That limited drop has ended!');price=d.price}else price=c.p;
  if((p.rox|0)<price)return toast('Not enough rox yet!');
  busy=true;
  try{await db.doc('players/'+me).update({rox:(p.rox|0)-price});await db.doc('items/'+rid()).set({owner:me,cid,...(v?{v}:{}),at:Date.now()});toast(itName({cid,v})+' is yours!')}
  catch(e){toast('Could not buy that. Try again.')}
  busy=false;
}

/* ================= LOCKER ================= */
function vLocker(){
  const p=myP();if(!p)return needJoin();
  const mine=owned(me),lk=locked();
  const eqIds=Object.values(p.equipped||{});
  return `<div class="hero">${av(p)}</div><div class="stump"></div>
  <section class="sec"><h2>Your locker${badges(me)}</h2><p class="lede">Tap an item to wear it. Tap again to take it off.</p>
  <div class="card"><label class="lb" style="margin-top:0">Fur colour</label><div class="swatches">${COLORS.map(c=>`<button data-color="${c}" class="${p.color===c?'on':''}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div>
  <label class="lb" for="nmIn">Monke name</label><div class="row nw"><input type="text" id="nmIn" maxlength="16" value="${esc(p.name)}"><button class="ghost" id="saveNm">Save</button></div>
  <div class="row" style="justify-content:space-between;margin-top:14px;font-size:13px;color:var(--mute)"><span>Logged in as ${esc(myEmail)}</span><button class="ghost" id="logOut">Log out</button></div></div>
  ${SLOTS.map(s=>{const arr=mine.filter(i=>CM[i.cid]?.s===s).sort((a,b)=>TI[itTier(b)].i-TI[itTier(a)].i||CM[b.cid].p-CM[a.cid].p);
   return `<h3 style="margin:18px 0 10px;font-size:22px">${SLOTN[s]} (${arr.length})</h3>${arr.length?`<div class="grid sm">${arr.map(i=>{const on=eqIds.includes(i.id);return `<button class="item ${on?'eq':''} ${lk.has(i.id)?'lk':''}" data-eq="${i.id}">${one(i)}<b>${esc(itName(i))}</b>${on?'<span class="t" style="background:var(--lava);color:#000">Wearing</span>':lk.has(i.id)?'<span class="t" style="background:#333">On auction</span>':tchip(itTier(i))}</button>`}).join('')}</div>`:'<p class="empty" style="padding:6px">None yet.</p>'}`}).join('')}
  </section>`;
}
async function equip(iid){
  const p=myP(),it=I[iid];if(!p||!it)return;const c=CM[it.cid];if(!c)return;
  const eq={hat:p.equipped?.hat||null,face:p.equipped?.face||null,neck:p.equipped?.neck||null};
  eq[c.s]=eq[c.s]===iid?null:iid;
  try{await db.doc('players/'+me).update({equipped:eq})}catch(e){toast('Could not save that.')}
}

/* ================= MARKET: auctions + trades ================= */
function itemChips(ids){return ids.map(id=>`<span class="chip">${one(I[id],'')}${I[id]?esc(itName(I[id])):'Gone item'}</span>`).join('')||'<span class="chip" style="padding:6px 10px">nothing</span>'}
function validT(t){const lk=locked();return t.give.every(id=>I[id]?.owner===t.from&&!lk.has(id))&&t.want.every(id=>I[id]?.owner===t.to&&!lk.has(id))}
const nextMin=a=>a.bidder?a.bid+Math.max(1,Math.ceil(a.bid*.05)):a.start;
function vMarket(){
  const p=myP();if(!p)return needJoin();
  const inc=T.filter(t=>t.to===me&&t.status==='open').length;
  return `<section class="sec"><h2>Market</h2><p class="lede">Auction your cosmetics for rox or swap them with other monkes.</p>
  <div class="sub"><button data-mkt="auctions" class="${mkt==='auctions'?'on':''}">Auctions</button><button data-mkt="trades" class="${mkt==='trades'?'on':''}">Trades${inc?` (${inc})`:''}</button></div>
  ${mkt==='auctions'?vAuctions():vTrade()}</section>`;
}
function vAuctions(){
  const now=Date.now(),lk=locked();
  const all=Object.entries(AU).map(([id,a])=>({id,...a})).filter(a=>CM[a.cid]);
  const live=all.filter(a=>a.status==='live').sort((a,b)=>a.endsAt-b.endsAt);
  const mineEnded=all.filter(a=>a.status!=='live'&&(a.seller===me||a.bidder===me)).sort((a,b)=>(b.endsAt)-(a.endsAt)).slice(0,6);
  const free=owned(me).filter(i=>!lk.has(i.id));
  const selIt=I[au.item]&&I[au.item].owner===me&&!lk.has(au.item)?{id:au.item,...I[au.item]}:null;
  const tier=selIt?itTier(selIt):null;
  const mySold=SOLD[me]|0;
  return `<div class="card"><h3>Sell a cosmetic</h3>
   <p style="margin:0 0 10px;font-size:14px;color:${mySold>=SELL_GOAL?'#8ff0a4':'var(--mute)'}">${mySold>=SELL_GOAL||B[me]?.seller===true?'You have the SELLER badge! '+mySold+' cosmetics sold.':'Sell '+SELL_GOAL+' cosmetics to earn the SELLER badge: '+mySold+' / '+SELL_GOAL+' sold.'}</p>
   ${free.length?`<p style="color:var(--mute);font-size:14px;margin:0 0 8px">Pick an item. The lowest starting price depends on its rarity.</p><div class="grid sm">${free.map(i=>`<button class="item ${au.item===i.id?'sel':''}" data-aui="${i.id}">${one(i)}<b>${esc(itName(i))}</b>${tchip(itTier(i))}</button>`).join('')}</div>
   ${selIt?`<div class="row" style="margin-top:12px;gap:6px">${TIERS.map(t=>`<span class="t t-${t.k}" style="${t.k===tier?'outline:2px solid #fff':''}">${t.n} ${t.min}+</span>`).join('')}</div>
   <label class="lb" for="auStart">Starting price (at least ${TI[tier].min})</label><input type="text" inputmode="numeric" id="auStart" value="${TI[tier].min}">
   <label class="lb" for="auDur">Length</label><select id="auDur"><option value="10">10 minutes</option><option value="60" selected>1 hour</option><option value="360">6 hours</option><option value="1440">24 hours</option><option value="4320">3 days</option></select>
   <button class="btn" id="auGo" style="width:100%;margin-top:14px">Start auction</button>`:''}`:'<p class="empty">You have no free cosmetics to sell.</p>'}</div>
  <h3 style="font-size:22px;margin:8px 0 10px">Live auctions (${live.length})</h3>
  ${live.length?live.map(a=>{const it={cid:a.cid,v:a.v},ended=a.endsAt<=now,mine=a.seller===me,lead=a.bidder===me;
    return `<div class="card au">${one(it)}<div><b>${esc(itName(it))}</b> ${tchip(itTier(it))}<div style="font-size:14px;color:var(--mute)">Seller: ${nm(a.seller)}</div>
    <div class="row" style="margin:4px 0;gap:12px"><span>${a.bidder?'Top bid':'Starts at'} ${rx(a.bidder?a.bid:a.start)}</span><span class="tl" data-end="${a.endsAt}">${fmtLeft(a.endsAt-now)}</span></div>
    ${a.bidder?`<div style="font-size:13px;color:${lead?'#8ff0a4':'var(--mute)'}">${lead?'You are winning!':'Leading: '+nm(a.bidder)} · ${a.bids|0} bids</div>`:''}
    ${ended?'<p class="bad" style="margin:6px 0 0">Ended. Waiting for the winner to collect.</p>':mine?(a.bidder?'':`<button class="ghost" data-aucan="${a.id}" style="margin-top:8px">Cancel auction</button>`):`<div class="row nw" style="margin-top:8px"><input type="text" inputmode="numeric" id="bid_${a.id}" value="${nextMin(a)}" aria-label="Your bid"><button class="btn" data-bid="${a.id}">Bid</button></div>`}
    </div></div>`}).join(''):'<p class="empty">No live auctions. Start one above!</p>'}
  ${mineEnded.length?`<h3 style="font-size:22px;margin:14px 0 8px">Your recent auctions</h3>${mineEnded.map(a=>`<div class="row" style="padding:6px 0;font-size:14px;color:var(--mute)">${esc(itName({cid:a.cid,v:a.v}))}: <b style="color:var(--ink)">${a.status==='sold'?(a.seller===me?'sold to '+nm(a.bidder)+' for '+(a.bid|0):'you won it for '+(a.bid|0)):esc(a.status)}</b></div>`).join('')}`:''}`;
}
async function startAuction(){
  const it=I[au.item];if(!it||it.owner!==me||busy)return;if(locked().has(au.item))return toast('Already on auction');
  const tier=itTier(it),start=parseInt($('auStart').value,10),dur=parseInt($('auDur').value,10)||60;
  if(!(start>=TI[tier].min))return toast(TI[tier].n+' items start at '+TI[tier].min+' rox or more');
  busy=true;
  try{await db.doc('auctions/'+rid()).set({seller:me,item:au.item,cid:it.cid,...(validV(it.v)?{v:it.v}:{}),start,bid:0,bidder:null,bids:0,at:Date.now(),endsAt:Date.now()+dur*6e4,status:'live'});
    const p=myP();if(Object.values(p.equipped||{}).includes(au.item)){const eq={...p.equipped};for(const k in eq)if(eq[k]===au.item)eq[k]=null;await db.doc('players/'+me).update({equipped:eq})}
    au.item='';toast('Auction started!')}
  catch(e){toast('Could not start the auction.')}
  busy=false;render();
}
async function placeBid(id){
  if(busy)return;const p=myP();const amt=parseInt(($('bid_'+id)||{}).value,10);
  busy=true;
  try{const ref=db.doc('auctions/'+id),s=await ref.get();const a=s.exists?s.data():null;
    if(!a||a.status!=='live'||a.endsAt<=Date.now())throw 'This auction has ended';
    if(a.seller===me)throw 'You can\'t bid on your own auction';
    if(!(amt>=nextMin(a)))throw 'Bid at least '+nextMin(a);
    if(amt>(p.rox|0))throw 'You only have '+(p.rox|0)+' rox';
    const left=a.endsAt-Date.now();
    await ref.update({bid:amt,bidder:me,bids:(a.bids|0)+1,...(left<30000?{endsAt:Date.now()+30000}:{})});toast('Bid placed!')}
  catch(e){toast(typeof e==='string'?e:'Could not bid.')}
  busy=false;
}
const settling=new Set();
async function settleAuctions(){
  if(!db||!me||!myP())return;const now=Date.now();
  for(const [id,a] of Object.entries(AU)){
    if(settling.has(id))continue;
    if(a.status==='live'&&a.endsAt<=now){
      if(!a.bidder&&a.seller===me){settling.add(id);try{await db.doc('auctions/'+id).update({status:'unsold'})}catch(e){}settling.delete(id)}
      else if(a.bidder===me){settling.add(id);try{
        const ref=db.doc('auctions/'+id),s=await ref.get(),f=s.data();if(!s.exists||f.status!=='live'||f.bidder!==me)throw 0;
        const is=await db.doc('items/'+f.item).get();const p=myP();
        if(!is.exists||is.data().owner!==f.seller||(p.rox|0)<f.bid){await ref.update({status:'failed'});toast('Auction for '+itName(f)+' failed: not enough rox or item gone')}
        else{await db.doc('players/'+me).update({rox:(p.rox|0)-f.bid});await db.doc('items/'+f.item).update({owner:me});await ref.update({status:'sold',done:Date.now()});toast('You won '+itName(f)+'!')}
      }catch(e){}settling.delete(id)}
    }
    if(a.status==='sold'&&a.seller===me&&!a.paid){settling.add(id);try{
      await db.doc('auctions/'+id).update({paid:true});const p=myP();await db.doc('players/'+me).update({rox:(p.rox|0)+(a.bid|0)});toast('Sold '+itName(a)+' for '+a.bid+' rox!')
    }catch(e){}settling.delete(id)}
  }
}
function vTrade(){
  const others=Object.values(P).filter(x=>x.uid!==me&&!banOf(x.uid)&&x.bot!==true).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  const inc=T.filter(t=>t.to===me&&t.status==='open');
  const out=T.filter(t=>t.from===me&&t.status==='open');
  const hist=T.filter(t=>(t.to===me||t.from===me)&&t.status!=='open').sort((a,b)=>(b.done||b.at)-(a.done||a.at)).slice(0,6);
  const lk=locked();
  const mine=owned(me).filter(i=>!lk.has(i.id)),theirs=tr.to?owned(tr.to).filter(i=>!lk.has(i.id)):[];
  const pick=(arr,set,attr)=>arr.length?`<div class="grid sm">${arr.map(i=>`<button class="item ${set.has(i.id)?'sel':''}" data-${attr}="${i.id}">${one(i)}<b>${esc(itName(i))}</b>${tchip(itTier(i))}</button>`).join('')}</div>`:'<p class="empty">No items here.</p>';
  return `${inc.length?`<h3 style="font-size:22px;margin:0 0 8px">Offers for you</h3>${inc.map(t=>`<div class="card"><b>${nm(t.from)}</b> wants to trade<div class="side">You get</div><div class="mini">${itemChips(t.give)}</div><div class="side">You give</div><div class="mini">${itemChips(t.want)}</div>${validT(t)?'':'<p class="bad">Some items changed hands. This offer can\'t go through.</p>'}<div class="acts"><button class="btn" data-acc="${t.id}" ${validT(t)?'':'disabled'}>Accept</button><button class="ghost" data-dec="${t.id}">Decline</button></div></div>`).join('')}`:''}
  <div class="card"><h3>New trade offer</h3>
  ${others.length?`<label class="lb" for="toSel" style="margin-top:0">Trade with</label><select id="toSel"><option value="">Pick a monke…</option>${others.map(o=>`<option value="${esc(o.uid)}" ${tr.to===o.uid?'selected':''}>${esc(o.name)} (${owned(o.uid).length} items)</option>`).join('')}</select>
  ${tr.to?`<div class="side" style="margin-top:14px;font-weight:800;color:var(--ink)">You give (${tr.give.size})</div>${pick(mine,tr.give,'tg')}<div class="side" style="margin-top:14px;font-weight:800;color:var(--ink)">You want from ${nm(tr.to)} (${tr.get.size})</div>${pick(theirs,tr.get,'tw')}<button class="btn" id="sendT" style="width:100%;margin-top:14px" ${tr.give.size+tr.get.size?'':'disabled'}>Send offer</button>`:''}`:'<p class="empty">No other monkes yet. Use Share at the top to invite friends.</p>'}
  </div>
  ${out.length?`<h3 style="font-size:22px;margin:14px 0 8px">Your pending offers</h3>${out.map(t=>`<div class="card">To <b>${nm(t.to)}</b><div class="side">You give</div><div class="mini">${itemChips(t.give)}</div><div class="side">You get</div><div class="mini">${itemChips(t.want)}</div><div class="acts"><button class="ghost" data-can="${t.id}">Cancel offer</button></div></div>`).join('')}`:''}
  ${hist.length?`<h3 style="font-size:22px;margin:14px 0 8px">Recent trades</h3>${hist.map(t=>`<div class="row" style="padding:6px 0;color:var(--mute);font-size:14px">${t.from===me?'You → '+nm(t.to):nm(t.from)+' → you'}: <b style="color:var(--ink)">${esc(t.status)}</b></div>`).join('')}`:''}`;
}
async function sendTrade(){
  if(busy||!tr.to)return;busy=true;
  try{await db.doc('trades/'+rid()).set({from:me,to:tr.to,give:[...tr.give],want:[...tr.get],status:'open',at:Date.now()});toast('Offer sent to '+(P[tr.to]?.name||'monke'));tr={to:'',give:new Set(),get:new Set()};render()}
  catch(e){toast('Could not send the offer.')}
  busy=false;
}
async function accept(tid){
  const t=T.find(x=>x.id===tid);if(!t||busy)return;busy=true;
  try{
    const ref=db.doc('trades/'+tid);const fresh=await ref.get();
    if(!fresh.exists||fresh.data().status!=='open'){toast('That offer is gone.');busy=false;return}
    if(!validT(t))throw 'stale';
    for(const id of t.give){const s=await db.doc('items/'+id).get();if(!s.exists||s.data().owner!==t.from)throw 'stale'}
    for(const id of t.want){const s=await db.doc('items/'+id).get();if(!s.exists||s.data().owner!==t.to)throw 'stale'}
    await ref.update({status:'trading'});
    for(const id of t.give)await db.doc('items/'+id).update({owner:t.to});
    for(const id of t.want)await db.doc('items/'+id).update({owner:t.from});
    await ref.update({status:'accepted',done:Date.now()});
    toast('Trade done!');
  }catch(e){toast(e==='stale'?'Items changed hands, offer cancelled.':'Trade failed. Try again.');if(e==='stale')try{await db.doc('trades/'+tid).update({status:'expired',done:Date.now()})}catch(_){}}
  busy=false;
}
async function setStatus(tid,s){try{await db.doc('trades/'+tid).update({status:s,done:Date.now()})}catch(e){toast('Could not update.')}}

/* ================= HANGOUT ================= */
const VOICES=['buttery','airy','glassy','rounded'];
const voiceOf=uid=>VOICES[[...String(uid)].reduce((a,c)=>a+c.charCodeAt(0),0)%4];
function vHang(){
  if(!myP())return needJoin();
  if(!room)return `<section class="sec"><h2>Monke Hangout</h2><div class="note" style="margin:0">The Hangout needs an internet connection.</div></section>`;
  const hs=hangers(),kick=kickOf(me);
  if(!inHang)return `<section class="sec"><h2>Monke Hangout</h2><p class="lede">A live chat room for every monke. Join to see who's here and chat in real time.</p>
   <div class="hang">${hs.length?hs.map(h=>`<div class="hm">${av(P[h.uid])}<span>${esc(P[h.uid].name)}</span></div>`).join(''):'<p class="empty" style="grid-column:1/-1">Nobody here yet. Be the first!</p>'}</div>
   ${kick?`<div class="note" style="margin:0 0 10px">You were kicked from the Hangout${kick.reason?': '+esc(kick.reason):''}. You can come back in ${fmtLeft(kick.until-Date.now())}.</div>`:''}
   <button class="btn" id="hJoin" style="width:100%" ${kick?'disabled':''}>Join Hangout (${hs.length} inside)</button></section>`;
  return `<section class="sec"><div class="row" style="justify-content:space-between"><h2>Monke Hangout</h2><button class="ghost" id="hLeave">Leave</button></div>
   <p class="lede">${hs.length} monke${hs.length===1?'':'s'} in the room</p>
   <div class="hang">${hs.map(h=>{const t=h.talk||(saidAt[h.uid]&&Date.now()-saidAt[h.uid]<3500);return `<div class="hm ${t?'talk':''}">${canMod()&&h.uid!==me&&!adminUids.includes(h.uid)?`<button class="k" data-kick="${esc(h.uid)}">Kick</button>`:''}${av(P[h.uid])}<span>${esc(P[h.uid].name)}${h.uid===me?' (you)':''}</span></div>`}).join('')}</div>
   <div class="log" id="hLog">${msgs.length?msgs.map(m=>m.sys?`<p class="sys">${esc(m.text)}</p>`:`<p><b>${esc(P[m.uid]?.name||'Monke')}</b>${badges(m.uid)}: ${esc(m.text)}</p>`).join(''):'<p class="sys">Say hi! Be nice: the developer can kick and ban.</p>'}</div>
   <div class="row nw" style="margin-top:10px">${dict?`<button class="mic ${talking?'live':''}" id="hMic" aria-label="${talking?'Stop talking':'Talk'}"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg></button>`:''}
   <input type="text" id="hIn" maxlength="200" placeholder="${talking?'Listening…':'Type a message'}"><button class="btn" id="hSend">Send</button></div>
   ${tts?`<button class="ghost" id="hRead" style="width:100%;margin-top:10px">${readAloud?'Read-aloud is ON: tap to stop':'Turn on read-aloud'}</button>`:''}
   
  </section>`;
}
let lastPres='';
function pushPresence(){
  if(!room||!me||!myP())return;const p=myP();
  const st={uid:me,name:p.name,hang:inHang,talk:talking};const j=JSON.stringify(st);if(j===lastPres)return;lastPres=j;
  try{room.presence(st)}catch(e){}
}
function joinHang(){if(kickOf(me))return toast('You were kicked. Try later.');inHang=true;hangJoinedAt=Date.now();msgs=[{sys:1,text:'You joined the Hangout'}];pushPresence();render()}
function leaveHang(why){inHang=false;if(talking&&dict)dict.stop().catch(()=>{});talking=false;if(tts)try{tts.stop()}catch(e){}pushPresence();if(why)toast(why);render()}
function say(text){
  text=clean(String(text||'').trim().slice(0,200));if(!text||!inHang||!room)return;
  if(Date.now()-lastSay<600)return;lastSay=Date.now();
  try{Promise.resolve(room.emit('say',{uid:me,text,at:Date.now()})).catch(()=>toast('Message not sent'))}catch(e){toast('Could not send.');return}
  addMsg(me,text);
}
function addMsg(uid,text){saidAt[uid]=Date.now();msgs.push({uid,text});if(msgs.length>80)msgs.shift();
  if(tab==='hang'&&!gameOn){const l=$('hLog');const near=l&&l.scrollHeight-l.scrollTop-l.clientHeight<60;render();const l2=$('hLog');if(l2&&(near||uid===me))l2.scrollTop=l2.scrollHeight}}
function onSay(ev){
  const m=ev&&typeof ev.data==='object'&&ev.data&&'text' in ev.data?ev.data:ev;
  if(!m||typeof m.text!=='string'||typeof m.uid!=='string'||!inHang||m.uid===me||!P[m.uid]||banOf(m.uid))return;
  const text=clean(m.text.slice(0,200));addMsg(m.uid,text);
  if(readAloud&&tts)tts.add([{text:(P[m.uid].name||'Monke')+' says: '+text,voice:voiceOf(m.uid)}]).catch(()=>{});
}
function micClick(){
  if(!dict)return;
  if(talking){dict.stop().catch(()=>{});return}
  dict.start().catch(e=>{talking=false;pushPresence();render();toast(e?.code==='not_granted'||e==='not_granted'?'Mic permission was turned down. You can still type.':'Mic could not start.')});
}

/* ================= MONKES (players, subs, kudos) ================= */
function vMonkes(){
  if(!myP())return needJoin();
  const {fol,kud}=stats(),on=onlineSet(),subs=mySubs();
  let list=Object.values(P).filter(p=>!banOf(p.uid)||isDev);
  if(mk==='following')list=list.filter(p=>subs.includes(p.uid));
  const key={rox:p=>p.rox|0,kudos:p=>kud[p.uid]|0,subs:p=>fol[p.uid]|0,items:p=>IC[p.uid]|0}[mkSort]||(p=>p.rox|0);
  list.sort((a,b)=>key(b)-key(a));
  return `<section class="sec"><h2>Monkes</h2><p class="lede">Subscribe to your favourite players and give them kudos. You can give each player up to 1,000 kudos.</p>
  <div class="sub"><button data-mk="all" class="${mk==='all'?'on':''}">Everyone</button><button data-mk="following" class="${mk==='following'?'on':''}">Subscribed (${subs.length})</button></div>
  <div class="sub">${[['rox','Most rox'],['items','Most cosmetics'],['kudos','Most kudos'],['subs','Most subscribers']].map(([k,l])=>`<button data-ms="${k}" class="${mkSort===k?'on':''}">${l}</button>`).join('')}</div>
  ${list.length?list.map((p,i)=>{const isMe=p.uid===me,sub=subs.includes(p.uid),g=kGiven(p.uid)+(kPend[p.uid]|0);
   return `<div class="pl ${isMe?'me':''}"><span class="n">${i+1}</span>${av(p)}<span><b>${on.has(p.uid)?'<span class="on-dot" title="Online"></span>':''}${esc(p.name)}${badges(p.uid)}${banOf(p.uid)?' <span class="t" style="background:#5a1010;color:#fff">banned</span>':''}</b>
   <small><span>${rx(p.rox)}</span><span>${IC[p.uid]|0} cosmetics</span><span>${fol[p.uid]|0} subs</span><span id="kd_${esc(p.uid)}">${kud[p.uid]|0} kudos</span></small></span>
   ${isMe?'':`<div class="pb"><button class="${sub?'ghost':'subd'}" data-sub="${esc(p.uid)}">${sub?'Subscribed':'Subscribe'}</button><button class="kd" data-kudo="${esc(p.uid)}" ${g>=1000?'disabled':''}>Kudos <span id="kg_${esc(p.uid)}">${g}</span>/1000</button></div>`}</div>`}).join(''):`<p class="empty">${mk==='following'?'You haven\'t subscribed to anyone yet.':'Nobody here yet.'}</p>`}
  </section>`;
}
async function toggleSub(uid){
  const list=mySubs().slice();const i=list.indexOf(uid);if(i>=0)list.splice(i,1);else list.push(uid);
  try{await db.doc('subs/'+me).set({list})}catch(e){toast('Could not update.')}
}
function giveKudo(uid){
  if(uid===me||!P[uid])return;
  const g=kGiven(uid)+(kPend[uid]|0);if(g>=1000)return toast('You\'ve given the max 1,000 kudos to '+P[uid].name);
  kPend[uid]=(kPend[uid]|0)+1;
  const el=$('kg_'+uid);if(el)el.textContent=g+1;const r=$('kd_'+uid);if(r){const n=parseInt(r.textContent,10)||0;r.textContent=(n+1)+' kudos'}
  if(g+1>=1000){const b=document.querySelector(`[data-kudo="${CSS.escape(uid)}"]`);if(b)b.disabled=true}
  clearTimeout(kTimer);kTimer=setTimeout(flushKudos,500);
}
async function flushKudos(){
  const pend=kPend;kPend={};if(!Object.keys(pend).length)return;
  for(const [u,n] of Object.entries(pend))kLocal[u]=Math.min(1000,(kLocal[u]|0)+n);
  try{await db.doc('kudos/'+me).set({to:{...kLocal}})}catch(e){toast('Could not save kudos.')}
}

/* ================= DEV ================= */
const dv={botN:'5',boost:'10',amt:'500',qty:'1',cos:'party',v:'',banAmt:'1',banUnit:'h',reason:''};
function vDev(){
  if(!isDev)return '<p class="empty">Developer only.</p>';
  const list=Object.values(P).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  if(!devTo||!P[devTo])devTo=me;
  const t=P[devTo],b=B[devTo]||{},ban=banOf(devTo),hs=hangers();
  const bans=Object.keys(BN).filter(u=>banOf(u)&&P[u]);
  return `<section class="sec"><h2>Developer menu</h2><p class="lede">Gifts, badges and moderation. Only you can see this.</p>
  <div class="card devbox"><label class="lb" for="devSel" style="margin-top:0">Player</label>
  <select id="devSel">${list.map(p=>`<option value="${esc(p.uid)}" ${p.uid===devTo?'selected':''}>${esc(p.name)}${p.uid===me?' (you)':''}</option>`).join('')}</select>
  ${t?`<div class="pl" style="margin:10px 0 0"><span></span>${av(t)}<span><b>${esc(t.name)}${badges(devTo)}</b><small><span>${rx(t.rox)}</span><span>${owned(devTo).length} cosmetics</span>${ban?'<span style="color:#ff9b7a">Banned</span>':''}</small></span></div>`:''}</div>
  <div class="card devbox"><h3>Shiny rox</h3><div class="row nw"><input type="text" inputmode="numeric" id="devAmt" value="${esc(dv.amt)}" aria-label="Amount of rox"><button class="btn" data-drox="1">Give</button><button class="ghost" data-drox="-1">Take</button></div>
  <div class="row" style="margin-top:8px">${[100,1000,10000].map(n=>`<button class="ghost" data-dquick="${n}">+${n}</button>`).join('')}</div></div>
  <div class="card devbox"><h3>Give a cosmetic</h3><select id="devCos">${COS.map(c=>`<option value="${c.id}" ${dv.cos===c.id?'selected':''}>${esc(c.n)} (${TI[c.r].n}, ${c.s})</option>`).join('')}</select>
  <label class="lb" for="devV">Rarity variant</label><select id="devV"><option value="">Normal</option>${TIERS.filter(x=>x.i>=2).map(x=>`<option value="${x.k}" ${dv.v===x.k?'selected':''}>${x.n} variant</option>`).join('')}</select>
  <div class="row nw" style="margin-top:8px"><input type="text" inputmode="numeric" id="devQty" value="${esc(dv.qty)}" aria-label="How many" style="max-width:90px"><button class="btn" id="devGive" style="flex:1">Give for free</button></div>
  <button class="ghost" id="devAll" style="width:100%;margin-top:8px">Give one of every cosmetic</button></div>
  ${(()=>{const st=stats(),bs=Math.max(0,Number(b.bonusSubs)||0),bk=Math.max(0,Number(b.bonusKudos)||0);return `<div class="card devbox"><h3>Subscribers &amp; kudos</h3>
  <p style="margin:0 0 8px;font-size:14px;color:var(--mute)">${esc(t?.name||'')} has <b style="color:var(--ink)">${st.fol[devTo]|0} subs</b> (${bs} added by you) and <b style="color:var(--ink)">${st.kud[devTo]|0} kudos</b> (${bk} added by you).</p>
  <label class="lb" for="boostAmt" style="margin-top:0">Amount</label><input type="text" inputmode="numeric" id="boostAmt" value="${esc(dv.boost)}">
  <div class="row" style="margin-top:8px">${[10,100,1000].map(n=>`<button class="ghost" data-bq="${n}">${n}</button>`).join('')}</div>
  <div class="acts"><button class="btn" data-dboost="bonusSubs" data-dsign="1">Add subs</button><button class="ghost" data-dboost="bonusSubs" data-dsign="-1">Remove subs</button></div>
  <div class="acts"><button class="btn" data-dboost="bonusKudos" data-dsign="1">Add kudos</button><button class="ghost" data-dboost="bonusKudos" data-dsign="-1">Remove kudos</button></div>
  <p style="margin:8px 0 0;font-size:13px;color:var(--mute)">Remove only takes away subs and kudos you added, never ones from real players.</p></div>`})()}
  ${botCard()}
  <div class="card devbox"><h3>Badges</h3><div class="tgl">${BADGES.map(x=>`<button data-dbadge="${x.k}" class="${b[x.k]?'on':''}"><span class="bdg" style="margin:0"><i class="${x.c}"><svg viewBox="0 0 20 20">${x.ic}</svg>${x.n}</i></span> ${x.full}: ${b[x.k]?'on':'off'}</button>`).join('')}</div>${(SOLD[devTo]|0)>=SELL_GOAL?`<p style="margin:8px 0 0;font-size:13px;color:var(--mute)">${esc(t?.name||'')} earned SELLER by selling ${SOLD[devTo]} cosmetics, so they keep it even if you switch it off.</p>`:''}</div>
  ${modCards()}
  </section>`;
}
function modCards(){
  const t=P[devTo],ban=banOf(devTo),hs=hangers(),prot=adminUids.includes(devTo);
  const bans=Object.keys(BN).filter(u=>banOf(u)&&P[u]);
  return `  <div class="card devbox"><h3>Ban from the game</h3>
  ${ban?`<p style="margin:0 0 8px">Banned ${ban.until===-1?'forever':'for '+fmtLeft(ban.until-Date.now())+' more'}${ban.reason?'. Reason: '+esc(ban.reason):''}</p><button class="btn" id="devUnban" style="width:100%">Unban ${esc(t?.name)}</button>`:
  devTo===me?'<p style="color:var(--mute);margin:0">You can\'t ban yourself.</p>':prot?'<p style="color:var(--mute);margin:0">The developer can\'t be banned.</p>':`<label class="lb" for="banAmt" style="margin-top:0">How long</label><div class="row nw"><input type="text" inputmode="numeric" id="banAmt" value="${esc(dv.banAmt)}" style="max-width:100px"><select id="banUnit">${[['m','minutes'],['h','hours'],['d','days'],['f','forever']].map(([k,l])=>`<option value="${k}" ${dv.banUnit===k?'selected':''}>${l}</option>`).join('')}</select></div>
  <label class="lb" for="banWhy">Reason</label><input type="text" id="banWhy" maxlength="120" value="${esc(dv.reason)}" placeholder="e.g. Scamming in trades">
  <button class="btn" id="devBan" style="width:100%;margin-top:12px;background:#d3202a;color:#fff;box-shadow:0 4px 0 #7a0f14">Ban ${esc(t?.name)}</button>`}</div>
  <div class="card devbox"><h3>Kick from Hangout (${hs.length} inside)</h3>
  <p style="color:var(--mute);font-size:14px;margin:0 0 8px">Kicked players can't rejoin for 5 minutes. Uses the reason typed above.</p>
  ${hs.filter(h=>h.uid!==me&&!adminUids.includes(h.uid)).length?hs.filter(h=>h.uid!==me&&!adminUids.includes(h.uid)).map(h=>`<div class="row nw" style="justify-content:space-between;padding:4px 0"><span>${nm(h.uid)}</span><button class="ghost" data-kick="${esc(h.uid)}">Kick</button></div>`).join(''):'<p class="empty" style="padding:4px">Nobody else is in the Hangout.</p>'}</div>
  ${bans.length?`<div class="card devbox"><h3>Active bans</h3>${bans.map(u=>`<div class="row nw" style="justify-content:space-between;padding:4px 0"><span>${nm(u)} <small style="color:var(--mute)">${BN[u].until===-1?'forever':fmtLeft(BN[u].until-Date.now())}</small></span><button class="ghost" data-unban="${esc(u)}">Unban</button></div>`).join('')}</div>`:''}
`;
}
function vMod(){
  if(!canMod())return '<p class="empty">Staff only.</p>';
  const list=Object.values(P).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  if(!devTo||!P[devTo])devTo=me;const t=P[devTo];
  return `<section class="sec"><h2>Staff tools</h2><p class="lede">You have the STAFF badge, so you can ban players and kick them from the Hangout. Please use it fairly.</p>
  <div class="card devbox"><label class="lb" for="devSel" style="margin-top:0">Player</label>
  <select id="devSel">${list.map(p=>`<option value="${esc(p.uid)}" ${p.uid===devTo?'selected':''}>${esc(p.name)}${p.uid===me?' (you)':''}</option>`).join('')}</select>
  ${t?`<div class="pl" style="margin:10px 0 0"><span></span>${av(t)}<span><b>${esc(t.name)}${badges(devTo)}</b><small>${banOf(devTo)?'<span style="color:#ff9b7a">Banned</span>':'<span>Not banned</span>'}</small></span></div>`:''}</div>
  ${modCards()}
  </section>`;
}
async function devRox(n){const t=P[devTo];if(!t||!n)return;try{await db.doc('players/'+devTo).update({rox:Math.max(0,(t.rox|0)+n)});toast((n>0?'Gave ':'Took ')+Math.abs(n)+' rox '+(n>0?'to ':'from ')+t.name)}catch(e){toast('Could not change rox.')}}
async function devItems(list){if(!P[devTo]||busy)return;busy=true;try{for(const it of list)await db.doc('items/'+rid()).set({owner:devTo,cid:it.cid,...(validV(it.v)?{v:it.v}:{}),at:Date.now(),gift:true});toast('Gave '+list.length+' item'+(list.length>1?'s':'')+' to '+P[devTo].name)}catch(e){toast('Could not give that.')}busy=false}
async function devBoost(field,n){if(!P[devTo]||!n)return;const cur={...(B[devTo]||{})};const before=Math.max(0,Number(cur[field])||0);cur[field]=Math.max(0,before+n);if(cur[field]===before)return toast('Nothing to remove');try{await db.doc('badges/'+devTo).set(cur);toast((n>0?'Added ':'Removed ')+Math.abs(cur[field]-before)+(field==='bonusSubs'?' subs':' kudos')+(n>0?' to ':' from ')+P[devTo].name)}catch(e){toast('Could not save that.')}}
async function devBadge(k){const cur={...(B[devTo]||{})};cur[k]=!cur[k];try{await db.doc('badges/'+devTo).set(cur)}catch(e){toast('Could not change badges.')}}
async function devBan(){
  if(devTo===me||!canMod())return;if(adminUids.includes(devTo))return toast('The developer can\'t be banned.');const amt=parseFloat($('banAmt').value),u=$('banUnit').value,why=$('banWhy').value.trim().slice(0,120);
  if(u!=='f'&&!(amt>0))return toast('Type how long');
  const until=u==='f'?-1:Date.now()+amt*{m:6e4,h:36e5,d:864e5}[u];
  try{await db.doc('bans/'+devTo).set({until,reason:why,at:Date.now()});toast(P[devTo].name+' was banned');dv.reason=''}catch(e){toast('Could not ban.')}
}
async function devUnban(uid){try{await db.doc('bans/'+uid).set({until:0,reason:'',at:Date.now()});toast((P[uid]?.name||'Player')+' was unbanned')}catch(e){toast('Could not unban.')}}
async function devKick(uid){if(!canMod()||adminUids.includes(uid))return;const why=(($('banWhy')||{}).value||dv.reason||'').trim().slice(0,120);try{await db.doc('kicks/'+uid).set({until:Date.now()+3e5,reason:why,at:Date.now()});toast((P[uid]?.name||'Player')+' was kicked from the Hangout')}catch(e){toast('Could not kick.')}}

/* ================= render ================= */
function needJoin(){return offline?`<div class="note">Can't reach the game server. Check your internet connection. Minigames still work for practice.</div>`:`<p class="empty">Loading…</p>`}
function renderBan(){
  const b=!isDev&&me&&banOf(me);
  $('banHost').innerHTML=b?`<div class="ban"><div class="box"><h1>You're banned</h1><p style="font-size:18px">${b.until===-1?'This ban does not end.':'Time left: <b data-end="'+b.until+'">'+fmtLeft(b.until-Date.now())+'</b>'}</p>${b.reason?`<p>Reason: <b>${esc(b.reason)}</b></p>`:''}<p style="color:var(--mute);font-size:14px">The developer decides bans.</p></div></div>`:'';
  if(b&&inHang)leaveHang();
}
function renderNow(){
  renderHeader();renderTabs();renderBan();
  const keep={};view.querySelectorAll('input,select').forEach(e=>{if(e.id)keep[e.id]=e.value});
  const act=document.activeElement&&view.contains(document.activeElement)?document.activeElement.id:null;
  const log=$('hLog'),logTop=log?log.scrollTop:null;
  const y=scrollY;
  const pages={play:vPlay,shop:vShop,locker:vLocker,market:vMarket,hang:vHang,monkes:vMonkes,dev:vDev,mod:vMod};
  view.innerHTML=(offline&&tab!=='play'?needJoin():'')+(offline&&tab!=='play'?'':(pages[tab]||vPlay)());
  if(offline&&tab==='play')view.insertAdjacentHTML('afterbegin',needJoin());
  for(const [id,v] of Object.entries(keep)){const e=$(id);if(e&&!e.dataset.fresh)e.value=v}
  if(act){const e=$(act);if(e)e.focus()}
  const l2=$('hLog');if(l2&&logTop!==null)l2.scrollTop=logTop;
  scrollTo(0,y);
}
function render(){if(gameOn||spinning)return void(renderHeader(),renderTabs(),renderBan());renderNow()}

/* ================= events ================= */
view.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.game)return startGame(d.game);
  if(d.sf){shopF=d.sf;return render()}
  if(d.pc){playCat=d.pc;return render()}
  if(d.buy)return buy(d.buy,d.bv,Number(d.bp));
  if(d.eq)return equip(d.eq);
  if(d.color)return db&&db.doc('players/'+me).update({color:d.color});
  if(b.id==='saveNm'){const v=$('nmIn').value.trim();const er=nameErr(v,me);if(er)return toast(er);if(v.toLowerCase()===DEV_NAME.toLowerCase())claimDev().then(()=>{ensureDevBadge();render()});db.doc('players/'+me).update({name:v}).then(()=>toast('Name saved')).catch(()=>toast('Could not save name'));return}
  if(d.mkt){mkt=d.mkt;return render()}
  if(d.aui){au.item=au.item===d.aui?'':d.aui;return render()}
  if(b.id==='auGo')return startAuction();
  if(d.bid)return placeBid(d.bid);
  if(d.aucan)return db.doc('auctions/'+d.aucan).get().then(s=>{if(s.exists&&!s.data().bidder)return db.doc('auctions/'+d.aucan).update({status:'cancelled',endsAt:Date.now()}).then(()=>toast('Auction cancelled'));toast('Someone already bid')}).catch(()=>toast('Could not cancel'));
  if(d.tg){tr.give.has(d.tg)?tr.give.delete(d.tg):tr.give.add(d.tg);return render()}
  if(d.tw){tr.get.has(d.tw)?tr.get.delete(d.tw):tr.get.add(d.tw);return render()}
  if(b.id==='sendT')return sendTrade();
  if(d.acc)return accept(d.acc);
  if(d.dec)return setStatus(d.dec,'declined');
  if(d.can)return setStatus(d.can,'cancelled');
  if(b.id==='logOut')return FB.signOut(FB.auth).then(()=>location.reload());
  if(b.id==='hJoin')return joinHang();
  if(b.id==='hLeave')return leaveHang();
  if(b.id==='hMic')return micClick();
  if(b.id==='hSend'){const i=$('hIn');say(i.value);i.value='';return}
  if(b.id==='hRead'){readAloud=!readAloud;if(!readAloud&&tts)try{tts.stop()}catch(e){};if(readAloud&&tts)tts.speak('Read-aloud is on.').catch(()=>{});return render()}
  if(d.kick)return devKick(d.kick);
  if(d.mk){mk=d.mk;return render()}
  if(d.ms){mkSort=d.ms;return render()}
  if(d.sub)return toggleSub(d.sub);
  if(d.kudo)return giveKudo(d.kudo);
  if(d.wm){wheel.mode=d.wm;return render()}
  if(d.wsel){wheel.sel.has(d.wsel)?wheel.sel.delete(d.wsel):wheel.sel.add(d.wsel);return render()}
  if(b.id==='wSpin')return doSpin();
  if(d.drox){const n=parseInt($('devAmt').value,10);if(!(n>0))return toast('Type an amount');return devRox(n*Number(d.drox))}
  if(d.dquick)return devRox(Number(d.dquick));
  if(b.id==='devGive'){const q=Math.max(1,Math.min(50,parseInt($('devQty').value,10)||1));return devItems(Array(q).fill({cid:$('devCos').value,v:$('devV').value}))}
  if(b.id==='devAll')return devItems(COS.map(c=>({cid:c.id})));
  if(d.dbadge)return devBadge(d.dbadge);
  if(b.id==='botMake'){const n=Math.max(1,Math.min(100,parseInt(($('botN')||{}).value,10)||0));return createBots(n)}
  if(b.id==='botToggle'){botsOn=!botsOn;try{localStorage.setItem('mr_bots_on',botsOn?'1':'0')}catch(e){}toast(botsOn?'Bots are active':'Bots are paused');return render()}
  if(b.id==='botRename')return renameBot(devTo,($('botNm_'+devTo)||{}).value);
  if(b.id==='botDelOne'){if(isBot(devTo))return deleteBots([devTo]);return}
  if(b.id==='botDelAll'){if(!botDelArm){botDelArm=true;render();setTimeout(()=>{botDelArm=false;render()},5000);return}botDelArm=false;return deleteBots(Object.values(P).filter(p=>p.bot===true).map(p=>p.uid))}
  if(d.bq){dv.boost=d.bq;const i=$('boostAmt');if(i)i.value=d.bq;return}
  if(d.dboost){const n=parseInt(($('boostAmt')||{}).value,10);if(!(n>0))return toast('Type an amount');return devBoost(d.dboost,n*Number(d.dsign))}
  if(b.id==='devBan')return devBan();
  if(b.id==='devUnban')return devUnban(devTo);
  if(d.unban)return devUnban(d.unban);
});
view.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='hIn'){say(e.target.value);e.target.value=''}});
view.addEventListener('change',e=>{const id=e.target.id,v=e.target.value;
  if(id==='toSel'){tr={to:v,give:new Set(),get:new Set()};render()}
  if(id==='devSel'){devTo=v;render()}
  if(id==='devCos')dv.cos=v;if(id==='devV')dv.v=v;if(id==='banUnit')dv.banUnit=v;});
view.addEventListener('input',e=>{const id=e.target.id,v=e.target.value;
  if(id==='devAmt')dv.amt=v;if(id==='boostAmt')dv.boost=v;if(id==='botN')dv.botN=v;if(id==='devQty')dv.qty=v;if(id==='banAmt')dv.banAmt=v;if(id==='banWhy')dv.reason=v;if(id==='wAmt')wheel.amt=v;if(id==='shopQ'){shopQ=v;render()}});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.tab;scrollTo(0,0);render()}});
$('hAv').onclick=()=>{if(!myP())return;tab='locker';scrollTo(0,0);render()};
$('hDev').onclick=()=>{tab=isDev?'dev':'mod';scrollTo(0,0);render()};

/* ================= account creation ================= */
let joinShown=false;
function showJoin(){
  if(joinShown)return;joinShown=true;
  let col=COLORS[0];const name=isDev?DEV_NAME:'';const canDev=isDev||devOpen;
  const host=$('modalHost');
  host.innerHTML=`<div class="sign" role="dialog" aria-label="Create your account"><div class="wrap">
  <h1>Monke Rox</h1><p class="tag">Create your account to earn, buy, auction and trade with real players.</p>
  <div class="hero" id="jPrev" style="padding:14px 0 0"></div><div class="stump"></div>
  <div class="card" style="margin-top:22px">
   ${isDev?'<p style="margin:0 0 6px;color:#ffd9c2;font-weight:800">This is the developer account. Keep the name Plain to wear the DEV badge.</p>':devOpen?'<p style="margin:0 0 6px;color:#ffd9c2;font-weight:800">No developer yet! The first account named Plain becomes the game\'s developer.</p>':''}
   <label class="lb" for="jn" style="margin-top:${canDev?10:0}px">Choose your monke name</label>
   <input type="text" id="jn" maxlength="16" placeholder="e.g. BananaKing" autocomplete="off" value="${esc(name)}">
   <div class="msg" id="jMsg"></div>
   <label class="lb">Fur colour</label><div class="swatches" id="jSw"></div>
   <p style="margin:16px 0 0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">Starter gift: ${rx(100)}</p>
   <button class="btn" id="jGo" style="width:100%;margin-top:16px">Create account</button>
   <p style="font-size:13px;color:var(--mute);margin:12px 0 0">Your monke is saved to your account, so it follows you to any phone you log in on. Other players see your monke name, never your email.</p>
  </div></div></div>`;
  const drawPrev=()=>{$('jPrev').innerHTML=monke(col);$('jSw').innerHTML=COLORS.map(c=>`<button data-jc="${c}" class="${c===col?'on':''}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')};
  const check=()=>{const er=nameErr($('jn').value,me);const m=$('jMsg');const v=$('jn').value.trim();
    m.className='msg '+(v?(er?'no':'ok'):'');m.textContent=v?(er||(canDev&&v.toLowerCase()===DEV_NAME.toLowerCase()?'Developer name. You will get the DEV badge.':'Name is free!')):'';$('jGo').disabled=!!er;return er};
  drawPrev();check();
  $('jn').addEventListener('input',check);
  host.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.jc){col=b.dataset.jc;drawPrev();return}
    if(b.id==='jGo'){const er=check();if(er)return toast(er);const n=$('jn').value.trim();b.disabled=true;b.textContent='Creating…';
      try{if(n.toLowerCase()===DEV_NAME.toLowerCase())await claimDev();await db.doc('players/'+me).set({uid:me,name:n,color:col,rox:100,equipped:{hat:null,face:null,neck:null},best:{},joined:Date.now()});
        host.innerHTML='';host.onclick=null;toast('Welcome to the treehouse, '+n+'!')}
      catch(err){b.disabled=false;b.textContent='Create account';toast('Could not create your account. Try again.')}}
  };
}
function checkJoin(fromCache){if(me&&loaded.p&&!P[me]&&!fromCache)showJoin()}
function ensureDevBadge(){
  if(!isDev||devBadgeSet||!P[me]||!loaded.b)return;
  if(B[me]?.dev){devBadgeSet=true;return}
  devBadgeSet=true;db.doc('badges/'+me).set({...(B[me]||{}),dev:true}).catch(()=>{devBadgeSet=false});
}
const claimed=new Set();
async function claimGrants(){
  if(!db||!me||!myP()||!loaded.g||!loaded.b||spinning)return;
  for(const [id,g] of Object.entries(G)){
    if(g.to!==me||g.claimed||claimed.has(id)||!isDevBadge(g.from)||!(g.amount>0))continue;
    claimed.add(id);
    try{await db.doc('grants/'+id).update({claimed:true});const p=myP();await db.doc('players/'+me).update({rox:(p.rox|0)+Math.floor(g.amount)});toast('+'+Math.floor(g.amount)+' shiny rox from '+(P[g.from]?.name||'a developer')+'!')}catch(e){claimed.delete(id)}
  }
}

/* ================= bots ================= */
const isBot=uid=>P[uid]?.bot===true;
let botsOn=true,botDelArm=false,botBusy=false,lastBotChat=0;try{botsOn=localStorage.getItem('mr_bots_on')!=='0'}catch(e){}
const botHang=new Set(),botPres={},botJoin={};
const BOT_A=['Banana','Swift','Lava','Jungle','Rocky','Zippy','Coco','Mango','Turbo','Fuzzy','Sunny','Leafy','Sneaky','Bouncy','Shiny','Mossy','Speedy','Lucky'];
const BOT_B=['Monke','Climber','Swinger','Tagger','Runner','Chimp','Rox','Ape','Kong','Vine','Hopper','Grabber'];
const GREET=['hi everyone!','hey monkes','yo whats up','hello!!','im back','sup'];
const CHAT=['anyone wanna trade?','lava run is so hard lol','who has the most rox?','gg','tree climb is my fav','i need more rox','whats the best cosmetic?','limited drops look so good today','anyone playing monke flap?','i almost beat my best score','this hangout is chill','how do u get prismatic stuff','brb playing rox grab','who is it?','nice hat'];
const REPLY=['hey {n}!','lol {n}','yeah!','true','haha','i agree {n}','gg {n}','what?','ok!','sounds fun'];
const pickA=a=>a[Math.floor(Math.random()*a.length)];
function botCard(){
  const bots=Object.values(P).filter(p=>p.bot===true),hang=bots.filter(b=>botHang.has(b.uid)).length;
  return `<div class="card devbox"><h3>Bots (${bots.length})</h3>
  <p style="margin:0 0 8px;font-size:14px;color:var(--mute)">Bots play minigames, buy cosmetics and chat in the Hangout. Their rox reset to 0 every hour. They only act while the game is open on this phone.</p>
  <button class="${botsOn?'btn':'ghost'}" id="botToggle" style="width:100%">${botsOn?'Bots are active: tap to pause':'Bots are paused: tap to start'}</button>
  ${bots.length?`<p style="margin:8px 0 0;font-size:13px;color:var(--mute)">${hang} in the Hangout right now.</p>`:''}
  <label class="lb" for="botN">Create bots (1 to 100 at a time)</label><div class="row nw"><input type="text" inputmode="numeric" id="botN" value="${esc(dv.botN)}" style="max-width:110px"><button class="btn" id="botMake" style="flex:1" ${botBusy?'disabled':''}>${botBusy?'Working…':'Create bots'}</button></div>
  ${isBot(devTo)?`<label class="lb" for="botNm_${esc(devTo)}">Rename bot ${esc(P[devTo].name)}</label><div class="row nw"><input type="text" id="botNm_${esc(devTo)}" maxlength="16" value="${esc(P[devTo].name)}"><button class="btn" id="botRename">Save</button></div>`:''}
  ${isBot(devTo)?`<button class="ghost" id="botDelOne" style="width:100%;margin-top:10px" ${botBusy?'disabled':''}>Delete bot ${esc(P[devTo].name)}</button>`:''}
  ${bots.length?`<button class="ghost" id="botDelAll" style="width:100%;margin-top:10px;${botDelArm?'background:#d3202a;color:#fff':''}" ${botBusy?'disabled':''}>${botDelArm?'Tap again to delete all '+bots.length+' bots':'Delete all bots'}</button>`:''}
  <p style="margin:8px 0 0;font-size:13px;color:var(--mute)">Pick a bot as the player above to give it badges, rox or cosmetics like anyone else.</p></div>`;
}
async function renameBot(id,v){
  if(!isDev||!isBot(id))return;v=String(v||'').trim();
  if(v.toLowerCase()===DEV_NAME.toLowerCase())return toast('That name belongs to the developer');
  const er=nameErr(v,id);if(er)return toast(er);if(v===P[id].name)return toast('That\'s already its name');
  const old=P[id].name;
  try{await db.doc('players/'+id).update({name:v});if(botHang.has(id))botPresence(id,true);toast(old+' is now '+v)}catch(e){toast('Could not rename the bot.')}
}
function botName(used){for(let t=0;t<60;t++){const n=pickA(BOT_A)+pickA(BOT_B)+(Math.random()<.5?'':String(Math.floor(Math.random()*99)+1));if(n.length<=16&&!used.has(n.toLowerCase())&&!nameErr(n,'_'))return n}return 'MonkeBot'+Math.floor(Math.random()*99999)}
async function createBots(n){
  if(!isDev||botBusy)return;botBusy=true;render();const used=new Set(Object.values(P).map(p=>String(p.name).toLowerCase()));let made=0;const hr=Math.floor(Date.now()/36e5);
  try{for(let i=0;i<n;i++){const id='bot_'+rid(),name=botName(used);used.add(name.toLowerCase());
    await db.doc('players/'+id).set({uid:id,name,color:pickA(COLORS),rox:0,equipped:{hat:null,face:null,neck:null},best:{},joined:Date.now(),bot:true,resetHour:hr});
    await db.doc('badges/'+id).set({bot:true});made++}
    toast('Created '+made+' bot'+(made===1?'':'s'))}
  catch(e){toast(made?'Created '+made+' bots, then hit an error. Did you publish the new rules?':'Could not create bots. Publish the new Firebase rules first.')}
  botBusy=false;render();
}
async function deleteBots(ids){
  if(!isDev||botBusy||!ids.length)return;botBusy=true;render();let done=0;
  try{for(const id of ids){if(!isBot(id))continue;botHang.delete(id);
    for(const it of owned(id))await db.doc('items/'+it.id).delete();
    await db.doc('presence/'+id).delete().catch(()=>{});await db.doc('badges/'+id).delete();await db.doc('players/'+id).delete();done++}
    toast('Deleted '+done+' bot'+(done===1?'':'s'))}
  catch(e){toast('Stopped after deleting '+done+' bots.')}
  if(!P[devTo]||ids.includes(devTo))devTo=me;botBusy=false;render();
}
function botPresence(id,hang){botPres[id]=Date.now();db.doc('presence/'+id).set({uid:id,name:P[id]?.name||'',hang,talk:false,at:Date.now()}).catch(()=>{})}
function botSay(id,text){if(!P[id])return;lastBotChat=Date.now();if(!botHang.has(id)){botHang.add(id);botJoin[id]=Date.now();botPresence(id,true)}db.doc('chat/'+rid()).set({uid:id,text:String(text).slice(0,200),at:Date.now()}).catch(()=>{})}
function botHear(m){
  if(!isDev||!botsOn||!m||typeof m.text!=='string'||isBot(m.uid)||!P[m.uid]||Date.now()-Number(m.at||0)>15000)return;
  const t=m.text.toLowerCase();let who=[...botHang].find(id=>P[id]&&t.includes(String(P[id].name).toLowerCase()));
  if(!who&&/\bbots?\b/.test(t)&&botHang.size&&Math.random()<.5)who=pickA([...botHang]);
  if(who)setTimeout(()=>botSay(who,pickA(REPLY).replace('{n}',P[m.uid]?.name||'')),2000+Math.random()*2500);
}
async function botAct(b){
  const p={...b};
  if(Math.random()<.6||!COS.some(c=>c.p<=(p.rox|0))){
    const g=pickA(GAMES),earn=Math.max(5,Math.floor((.25+Math.random()*.75)*g.cap));
    await db.doc('players/'+p.uid).update({rox:(p.rox|0)+earn});P[p.uid]={...P[p.uid],rox:(p.rox|0)+earn};
    if(botHang.has(p.uid)&&Math.random()<.15)botSay(p.uid,'just got '+earn+' rox in '+g.n+'!');
  }else{
    const can=COS.filter(c=>c.p<=(p.rox|0)).sort((a,c)=>a.p-c.p);const c=can[Math.floor(Math.pow(Math.random(),1.6)*can.length)],iid=rid();
    await db.doc('items/'+iid).set({owner:p.uid,cid:c.id,at:Date.now()});
    const up={rox:(p.rox|0)-c.p};if(Math.random()<.6)up.equipped={...(p.equipped||{}),[c.s]:iid};
    await db.doc('players/'+p.uid).update(up);P[p.uid]={...P[p.uid],...up};
    if(botHang.has(p.uid)&&Math.random()<.35)botSay(p.uid,'just bought '+c.n+'!');
  }
}
async function botTick(){
  if(!isDev||!db||!myP()||!botsOn||botBusy||document.hidden)return;
  const bots=Object.values(P).filter(p=>p.bot===true&&!banOf(p.uid));if(!bots.length)return;
  const hr=Math.floor(Date.now()/36e5);let n=0;
  for(const b of bots)if(b.resetHour!==hr&&n<25){n++;P[b.uid]={...b,rox:0,resetHour:hr};db.doc('players/'+b.uid).update({rox:0,resetHour:hr}).catch(()=>{})}
  try{for(let k=0;k<Math.min(2,bots.length);k++)await botAct(P[pickA(bots).uid])}catch(e){}
  const humans=hangers().filter(h=>!isBot(h.uid)).length;
  for(const id of [...botHang])if(!P[id]||kickOf(id)||banOf(id)){botHang.delete(id);if(P[id])botPresence(id,false)}
  if(humans&&botHang.size<Math.min(4,bots.length)&&Math.random()<.35){const b=pickA(bots);if(!botHang.has(b.uid)&&!kickOf(b.uid))botSay(b.uid,pickA(GREET))}
  if(botHang.size&&Math.random()<(humans?.06:.5)){const id=pickA([...botHang]);if(Date.now()-(botJoin[id]||0)>60000){botHang.delete(id);botPresence(id,false)}}
  for(const id of botHang)if(Date.now()-(botPres[id]||0)>45000)botPresence(id,true);
  if(humans&&botHang.size&&Date.now()-lastBotChat>40000&&Math.random()<.5)botSay(pickA([...botHang]),pickA(CHAT));
}
setInterval(()=>{botTick().catch(()=>{})},15000);

/* ================= minigames ================= */
const GM=$('game'),cv=$('cv'),cx=cv.getContext('2d');
let gk=null,gs=null,gd=null,raf=0,last=0,W=0,H=0,DPR=1,earned=0;
function fit(){DPR=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0)}
addEventListener('resize',()=>{if(gameOn)fit()});
const R=Math.random,rr=(a,b)=>a+R()*(b-a),ri=n=>Math.floor(R()*n),hyp=Math.hypot;
const Z=()=>Math.max(22,Math.min(W,H)*.06);
const pick=arr=>{let r=R();for(const a of arr){if((r-=a[0])<0)return a[1]}return arr[arr.length-1][1]};
function C(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(0,r),0,7);cx.fill()}
function E(x,y,rx,ry,rot,c){cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,7);cx.fill()}
function Rc(x,y,w,h,c,r=0){cx.fillStyle=c;cx.beginPath();if(cx.roundRect&&r)cx.roundRect(x,y,w,h,r);else cx.rect(x,y,w,h);cx.fill()}
function Tx(t,x,y,sz,c,al='center'){cx.font=sz+'px "Lilita One",Nunito,sans-serif';cx.fillStyle=c;cx.textAlign=al;cx.textBaseline='middle';cx.fillText(t,x,y)}
function bg(c1,c2){const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2||c1);cx.fillStyle=g;cx.fillRect(0,0,W,H)}
function gem(x,y,z,c,sc){cx.fillStyle=c;cx.strokeStyle=sc;cx.lineWidth=3;cx.beginPath();cx.moveTo(x,y-z);cx.lineTo(x+z*.85,y-z*.3);cx.lineTo(x+z*.55,y+z*.8);cx.lineTo(x-z*.55,y+z*.8);cx.lineTo(x-z*.85,y-z*.3);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='rgba(255,255,255,.55)';cx.beginPath();cx.moveTo(x,y-z);cx.lineTo(x+z*.25,y-z*.3);cx.lineTo(x,y+z*.8);cx.lineTo(x-z*.25,y-z*.3);cx.fill()}
const ROXC={b:['#5ff0ff','#1aa9c9'],g:['#ffd23f','#b88a00'],l:['#ff5a1a','#8a2500']};
function drawMonke(x,y,r,col,lava){
  if(lava){cx.fillStyle='rgba(255,106,31,.25)';cx.beginPath();cx.arc(x,y,r*1.6,0,7);cx.fill()}
  C(x,y,r,lava?'#ff6a1f':col);E(x,y+r*.22,r*.62,r*.5,0,lava?'#ffd2a8':'#f1dcc0');
  cx.fillStyle='#1b1b1b';cx.beginPath();cx.arc(x-r*.28,y,r*.13,0,7);cx.arc(x+r*.28,y,r*.13,0,7);cx.fill();
}
function stepPops(s,dt){if(!s.pops)return;for(const q of s.pops)q.t-=dt;s.pops=s.pops.filter(q=>q.t>0)}
function drawPops(s){if(!s.pops)return;for(const q of s.pops){cx.globalAlpha=Math.max(0,q.t/.7);Tx(q.txt||((q.v>0?'+':'')+q.v),q.x,q.y-(.7-q.t)*60,24,q.v<0?'#ff7a4a':'#fff')}cx.globalAlpha=1}
function pop(s,x,y,v,txt){(s.pops=s.pops||[]).push({x,y,v,t:.7,txt})}
function btn(s,x,y,w,h,label,v,col='#2b5a3c',tc='#fff'){Rc(x,y,w,h,col,14);Tx(label,x+w/2,y+h/2,Math.min(30,h*.45),tc);s.btns.push({x,y,w,h,v})}
const hitBtn=(s,q)=>{for(const b of s.btns||[])if(q.x>=b.x&&q.x<=b.x+b.w&&q.y>=b.y&&q.y<=b.y+b.h)return b.v;return undefined};
function lose(s,why){s.lives--;s.flash=.3;if(s.lives<=0)over(why||'Out of lives!','Score: '+Math.floor(s.sc))}
function flash(s){if(s.flash>0){cx.fillStyle=`rgba(255,40,40,${s.flash})`;cx.fillRect(0,0,W,H);s.flash-=.02}}

/* ---- factories ---- */
const TAP=o=>({
  init:s=>{s.it=[];s.sp=0;s.pops=[];o.init&&o.init(s)},
  step:(s,dt)=>{s.sp-=dt;if(s.sp<=0){s.sp=o.rate/(1+s.t/40);const n=o.make(s);if(n)s.it.push(n)}
    for(const it of s.it){it.age=(it.age||0)+dt;it.life-=dt;if(it.vx){it.x+=it.vx*dt;if(it.x<it.z&&it.vx<0||it.x>W-it.z&&it.vx>0)it.vx*=-1}
      if(it.vy){it.y+=it.vy*dt;if(o.bounceY&&(it.y<90+it.z&&it.vy<0||it.y>H-it.z&&it.vy>0))it.vy*=-1}if(it.hit)it.hit=Math.max(0,it.hit-dt)}
    s.it=s.it.filter(it=>it.life>0&&it.y>-80);stepPops(s,dt)},
  down:(s,q)=>{for(let i=s.it.length-1;i>=0;i--){const it=s.it[i];if(o.visible&&!o.visible(it))continue;
    if(hyp(it.x-q.x,it.y-q.y)<it.z*1.35){it.hp=(it.hp||1)-1;it.hit=.15;if(it.hp<=0){s.sc=Math.max(0,s.sc+it.v);pop(s,it.x,it.y,it.v);s.it.splice(i,1)}return}}},
  draw:s=>{o.bg(s);for(const it of s.it){cx.globalAlpha=Math.min(1,it.life*3);o.draw(it,s);cx.globalAlpha=1}drawPops(s)}});
const CATCH=o=>({
  init:s=>{s.px=W/2;s.it=[];s.sp=0;s.pops=[]},
  step:(s,dt)=>{s.sp-=dt;if(s.sp<=0){s.sp=o.rate/(1+s.t/30);s.it.push(o.make(s))}const pw=Math.min(150,W*.3),py=H-70;
    for(const it of s.it){it.y+=it.vy*dt;it.x+=(it.vx||0)*dt;
      if(!it.done&&it.y>py-10&&it.y<py+22&&Math.abs(it.x-s.px)<pw/2+it.z*.4){it.done=1;s.sc=Math.max(0,s.sc+it.v);pop(s,it.x,py-20,it.v);if(it.v<0&&o.badLife)lose(s)}
      if(!it.done&&it.y>H+it.z){it.done=1;if(it.v>0&&o.missLife)lose(s,'Dropped too many!')}}
    s.it=s.it.filter(i=>!i.done);stepPops(s,dt)},
  down:(s,q)=>{s.px=q.x},move:(s,q)=>{s.px=q.x},
  draw:s=>{o.bg(s);for(const it of s.it)o.draw(it,s);const pw=Math.min(150,W*.3),py=H-70;
    if(o.paddle)o.paddle(s,pw,py);else{Rc(s.px-pw/2,py,pw,26,'#8a5a2b',8);Rc(s.px-pw/2+6,py+4,pw-12,6,'#a8703a',3)}drawPops(s);flash(s)}});
const DODGE=o=>({
  hud:s=>s.t.toFixed(1)+'s',
  init:s=>{s.r=Math.max(16,Math.min(W,H)*.045);s.px=W/2;s.py=o.free?H/2:H-70;s.tx=s.px;s.ty=s.py;s.hz=[];s.sp=.6},
  step:(s,dt)=>{s.sc=s.t;s.sp-=dt;if(s.sp<=0){s.sp=o.rate/(1+s.t/25);s.hz.push(o.make(s))}
    const dx=s.tx-s.px,dy=o.free?s.ty-s.py:0,d=hyp(dx,dy),m=Math.min(d,420*dt);if(d>1){s.px+=dx/d*m;s.py+=dy/d*m}
    s.px=Math.max(s.r,Math.min(W-s.r,s.px));s.py=Math.max(70+s.r,Math.min(H-s.r,s.py));
    for(const h of s.hz){h.x+=h.vx*dt;h.y+=h.vy*dt;if(hyp(h.x-s.px,h.y-s.py)<h.r+s.r*.8)return over('Ouch!','You survived '+s.t.toFixed(1)+' seconds')}
    s.hz=s.hz.filter(h=>h.x>-80&&h.x<W+80&&h.y<H+80)},
  down:(s,q)=>{s.tx=q.x;s.ty=q.y},move:(s,q)=>{s.tx=q.x;s.ty=q.y},
  draw:s=>{o.bg(s);for(const h of s.hz)o.draw(h,s);drawMonke(s.px,s.py,s.r,s.col)}});
function mathQ(s){const op=pick([[.45,'+'],[.35,'-'],[.2,'×']]);let a,b,ans;
  if(op==='×'){a=2+ri(8);b=2+ri(8);ans=a*b}else{a=3+ri(20+s.sc*2);b=2+ri(15+s.sc);if(op==='-'&&b>a)[a,b]=[b,a];ans=op==='+'?a+b:a-b}
  const opts=new Set([ans]);while(opts.size<3)opts.add(ans+(ri(2)?1:-1)*(1+ri(6)));s.q={t:`${a} ${op} ${b}`,ans,opts:[...opts].sort(()=>R()-.5)}}
const CLR=[['RED','#ff4b4b'],['BLUE','#4b9bff'],['GREEN','#4bd06b'],['YELLOW','#ffd23f']];
function clashQ(s){const w=ri(4),m=R()<.5;let c=m?w:(w+1+ri(3))%4;s.q={w,c,m}}

/* ---- the 33 games ---- */
const GAMES=[
 {k:'run',n:'Lava Run',cat:'dodge',cap:80,mult:2,d:'Drag to run. Don\'t get tagged by the lava monkes!',bg:'#4a1a08',ic:'<circle cx="35" cy="40" r="16" fill="#ff6a1f"/><circle cx="35" cy="40" r="24" fill="#ff6a1f" opacity=".25"/><circle cx="66" cy="62" r="14" fill="#6b4a3a"/><ellipse cx="66" cy="65" rx="9" ry="7" fill="#f1dcc0"/>',
  hud:s=>s.t.toFixed(1)+'s',
  init:s=>{s.r=Math.max(16,Math.min(W,H)*.045);s.p={x:W/2,y:H/2};s.tg=null;s.lv=[];s.next=0},
  step:(s,dt)=>{s.sc=s.t;const p=s.p;
    if(s.tg){const dx=s.tg.x-p.x,dy=s.tg.y-p.y,d=hyp(dx,dy),sp=300*dt;if(d>2){p.x+=dx/d*Math.min(sp,d);p.y+=dy/d*Math.min(sp,d)}}
    p.x=Math.max(s.r,Math.min(W-s.r,p.x));p.y=Math.max(s.r+60,Math.min(H-s.r,p.y));
    if(s.t>=s.next){const c=[[s.r,70],[W-s.r,70],[s.r,H-s.r],[W-s.r,H-s.r]][ri(4)];s.lv.push({x:c[0],y:c[1],w:R()*6});s.next+=s.lv.length<2?3:5}
    const sp=95+s.t*3.2;
    for(const l of s.lv){l.w+=dt;const dx=p.x-l.x,dy=p.y-l.y,d=hyp(dx,dy)||1,wob=Math.sin(l.w*2)*.5;l.x+=(dx/d+wob*-dy/d)*sp*dt;l.y+=(dy/d+wob*dx/d)*sp*dt;
      if(d<s.r*1.8)return over('Tagged! You\'re lava','You survived '+s.t.toFixed(1)+' seconds')}},
  down:(s,q)=>{s.tg=q},move:(s,q)=>{s.tg=q},
  draw:s=>{bg('#1d4a2c');cx.fillStyle='#235536';for(let x=0;x<W;x+=48)for(let y=(x/48%2)*24;y<H;y+=48)cx.fillRect(x,y,24,24);for(const l of s.lv)drawMonke(l.x,l.y,s.r,0,true);drawMonke(s.p.x,s.p.y,s.r,s.col)}},
 {k:'grab',n:'Rox Grab',cat:'tap',cap:60,mult:1,time:20,d:'Tap shiny rox fast. Gold is worth 5. Avoid lava rocks.',bg:'#0c3442',ic:'<polygon points="50,10 82,34 70,84 30,84 18,34" fill="#5ff0ff" stroke="#1aa9c9" stroke-width="4"/>',
  ...TAP({rate:.42,make:s=>{const k=pick([[.1,'g'],[.17,'l'],[.73,'b']]);const z=Z();return{x:rr(z,W-z),y:rr(90+z,H-z),z,life:1.5,k,v:k==='g'?5:k==='l'?-3:1}},
   draw:it=>gem(it.x,it.y,it.z,...ROXC[it.k]),bg:()=>{bg('#0c2a33');cx.fillStyle='#103844';for(let i=0;i<14;i++){cx.beginPath();cx.arc((i*97)%W,(i*173)%H,40+i%3*20,0,7);cx.fill()}}})},
 {k:'climb',n:'Tree Climb',cat:'reflex',cap:70,mult:.5,d:'Tap left or right to climb. Dodge the branches!',bg:'#2e1d0c',ic:'<rect x="40" y="4" width="20" height="92" fill="#7a4b28"/><rect x="60" y="20" width="30" height="9" rx="4" fill="#5a3519"/><rect x="10" y="52" width="30" height="9" rx="4" fill="#5a3519"/><circle cx="25" cy="80" r="11" fill="#3fae5a"/>',
  hud:s=>s.sc+' up',
  init:s=>{s.side='L';s.segs=[null,null,null,'R',null,'L',null,null,'R'];s.e=1},
  step:(s,dt)=>{s.e-=dt*(.22+s.sc*.004);if(s.e<=0)over('Too slow, monke!','You climbed '+s.sc+' branches')},
  down:(s,q)=>{const side=q.x<W/2?'L':'R';s.side=side;if(s.segs[0]===side)return over('Bonk! Branch hit','You climbed '+s.sc+' branches');
    s.segs.shift();const prev=s.segs[s.segs.length-1];s.segs.push(prev?null:(R()<.65?(R()<.5?'L':'R'):null));s.sc++;s.e=Math.min(1,s.e+.09);
    if(s.segs[0]===side)over('Bonk! Branch hit','You climbed '+s.sc+' branches')},
  key:(s,k)=>{if(k==='ArrowLeft')GAMES[2].down(s,{x:0,y:0});if(k==='ArrowRight')GAMES[2].down(s,{x:W,y:0})},
  draw:s=>{const n=8,h=(H-60)/n,tw=Math.min(90,W*.2),m=W/2;bg('#2a6a8a','#1d4a2c');
    Rc(m-tw/2,0,tw,H,'#7a4b28');cx.fillStyle='#5a3519';for(let y=0;y<H;y+=36)cx.fillRect(m-tw/2+10,y+(s.sc%2)*18,6,18);
    for(let i=0;i<n;i++){const b=s.segs[i];if(!b)continue;const y=H-(i+1)*h+h*.35,bw=Math.min(W*.32,180);
      Rc(b==='L'?m-tw/2-bw:m+tw/2,y,bw,h*.22,'#5a3519');C(b==='L'?m-tw/2-bw:m+tw/2+bw,y+h*.1,h*.3,'#3fae5a')}
    const r=Math.min(h*.38,34);drawMonke(s.side==='L'?m-tw/2-r-4:m+tw/2+r+4,H-h*.5,r,s.col);
    Rc(20,H-22,W-40,10,'rgba(0,0,0,.4)');Rc(20,H-22,(W-40)*Math.max(0,s.e),10,s.e>.3?'#5ff0ff':'#ff6a1f');
    if(s.sc<3){Tx('tap left',W*.2,H*.45,18,'rgba(255,255,255,.35)');Tx('tap right',W*.8,H*.45,18,'rgba(255,255,255,.35)')}}},
 // ---- tap games
 {k:'bash',n:'Banana Bash',cat:'tap',cap:50,mult:1,time:20,d:'Tap the bananas. Rotten ones cost you 2!',bg:'#5a4a08',ic:'<ellipse cx="50" cy="50" rx="34" ry="14" transform="rotate(-30 50 50)" fill="#ffd93b"/><circle cx="78" cy="34" r="5" fill="#5a3519"/>',
  ...TAP({rate:.5,make:s=>{const z=Z(),r=R()<.22;return{x:rr(z,W-z),y:rr(90+z,H-z),z,life:1.4,v:r?-2:1,r}},
   draw:it=>{cx.save();cx.translate(it.x,it.y);cx.rotate(-.55);E(0,0,it.z,it.z*.42,0,it.r?'#6b5a1a':'#ffd93b');C(it.z*.92,0,it.z*.15,'#5a3519');if(it.r){C(-it.z*.3,0,it.z*.12,'#3a300a');C(it.z*.2,it.z*.1,it.z*.09,'#3a300a')}cx.restore()},
   bg:()=>bg('#2f6b2a','#1d4a2c')})},
 {k:'bugs',n:'Bug Squash',cat:'tap',cap:60,mult:1,time:25,d:'Squash crawling bugs. Ladybugs are worth 3. Never squash a bee!',bg:'#3a2a10',ic:'<ellipse cx="50" cy="55" rx="22" ry="28" fill="#d3202a"/><circle cx="50" cy="26" r="11" fill="#222"/><circle cx="42" cy="50" r="5" fill="#222"/><circle cx="58" cy="64" r="5" fill="#222"/>',
  ...TAP({rate:.6,bounceY:true,make:s=>{const k=pick([[.65,'bug'],[.15,'lady'],[.2,'bee']]),z=Z()*.85,a=rr(0,6.28),sp=(k==='lady'?170:k==='bee'?120:90)+s.t*2;
    return{x:rr(z,W-z),y:rr(100+z,H-z),z,life:4,k,v:k==='lady'?3:k==='bee'?-3:1,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp}},
   draw:it=>{const z=it.z;const c=it.k==='lady'?'#d3202a':it.k==='bee'?'#ffd23f':'#3b3b3b';cx.strokeStyle='#111';cx.lineWidth=2;cx.beginPath();for(const sx of[-1,1])for(const sy of[-.4,0,.4]){cx.moveTo(it.x,it.y+sy*z);cx.lineTo(it.x+sx*z*1.1,it.y+sy*z*1.3)}cx.stroke();
    E(it.x,it.y,z*.8,z,0,c);C(it.x,it.y-z,z*.45,'#111');if(it.k==='bee'){Rc(it.x-z*.8,it.y-z*.2,z*1.6,z*.25,'#111');Rc(it.x-z*.8,it.y+z*.3,z*1.6,z*.25,'#111');E(it.x-z*.7,it.y-z*.5,z*.4,z*.25,0,'rgba(255,255,255,.7)');E(it.x+z*.7,it.y-z*.5,z*.4,z*.25,0,'rgba(255,255,255,.7)')}
    if(it.k==='lady'){C(it.x-z*.35,it.y,z*.18,'#111');C(it.x+z*.35,it.y+z*.35,z*.18,'#111')}},
   bg:()=>bg('#6b4a2b','#4a3019')})},
 {k:'balloon',n:'Balloon Pop',cat:'tap',cap:60,mult:1,time:25,d:'Pop the balloons as they float up. Gold ones are worth 4. Black spiky ones cost 3.',bg:'#1b4a6b',ic:'<ellipse cx="50" cy="40" rx="22" ry="27" fill="#ee6fa8"/><path d="M50 67 Q45 80 52 95" stroke="#fff" stroke-width="2" fill="none"/>',
  ...TAP({rate:.45,make:s=>{const k=pick([[.1,'g'],[.15,'x'],[.75,'n']]),z=Z()*1.1;return{x:rr(z,W-z),y:H+z,vy:-(rr(80,140)+s.t*3),z,life:14,k,v:k==='g'?4:k==='x'?-3:1,c:['#ee6fa8','#2f8fd8','#3fae5a','#f08a24','#8e5bd6'][ri(5)]}},
   draw:it=>{const z=it.z;cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(it.x,it.y+z*1.2);cx.quadraticCurveTo(it.x-8,it.y+z*1.8,it.x+3,it.y+z*2.4);cx.stroke();
    E(it.x,it.y,z*.85,z*1.1,0,it.k==='g'?'#ffc531':it.k==='x'?'#222':it.c);E(it.x-z*.3,it.y-z*.4,z*.18,z*.3,-.4,'rgba(255,255,255,.45)');
    if(it.k==='x'){cx.strokeStyle='#888';cx.lineWidth=2;cx.beginPath();for(let a=0;a<6.28;a+=.8){cx.moveTo(it.x+Math.cos(a)*z*.85,it.y+Math.sin(a)*z*1.1);cx.lineTo(it.x+Math.cos(a)*z*1.2,it.y+Math.sin(a)*z*1.4)}cx.stroke()}},
   bg:()=>bg('#5fb0e8','#bfe6ff')})},
 {k:'firefly',n:'Firefly Catch',cat:'tap',cap:60,mult:1.2,time:25,d:'Fireflies blink on and off. Tap them while they glow!',bg:'#0b1633',ic:'<circle cx="50" cy="50" r="26" fill="#ffe066" opacity=".3"/><circle cx="50" cy="50" r="12" fill="#fff6a6"/>',
  ...TAP({rate:.5,visible:it=>Math.sin(it.age*4+it.ph)>-.2,make:s=>{const z=Z()*.8;return{x:rr(z,W-z),y:rr(100+z,H-z),z,life:3.6,ph:rr(0,6),v:R()<.12?3:1,vx:rr(-20,20)}},
   draw:it=>{if(Math.sin(it.age*4+it.ph)<=-.2){C(it.x,it.y,it.z*.18,'#3a3a20');return}const g=it.v>1?'#7fffd4':'#fff6a6';cx.globalAlpha*=.3;C(it.x,it.y,it.z*1.2,g);cx.globalAlpha=Math.min(1,it.life*3);C(it.x,it.y,it.z*.45,g)},
   bg:()=>{bg('#0b1633','#14251a');for(let i=0;i<30;i++)C((i*131)%W,(i*71)%(H*.5),1.2,'#fff')}})},
 {k:'whack',n:'Whack-a-Monke',cat:'tap',cap:60,mult:1,time:25,d:'Bonk monkes as they pop out of holes. Gold monkes are worth 4. Don\'t bonk lava monkes!',bg:'#4a3019',ic:'<ellipse cx="50" cy="75" rx="34" ry="12" fill="#2a1a0c"/><circle cx="50" cy="52" r="20" fill="#6b4a3a"/><ellipse cx="50" cy="56" rx="12" ry="10" fill="#f1dcc0"/>',
  ...(()=>{const hole=i=>{const cw=Math.min(W*.3,(H-160)*.3);return{x:W/2+(i%3-1)*cw*1.05,y:H*.55+(Math.floor(i/3)-1)*cw*.95,r:cw*.34}};
   return TAP({rate:.55,make:s=>{const busy=new Set(s.it.map(i=>i.h));const free=[...Array(9).keys()].filter(i=>!busy.has(i));if(!free.length)return null;const h=free[ri(free.length)],p=hole(h),k=pick([[.08,'g'],[.2,'l'],[.72,'m']]);
     return{h,x:p.x,y:p.y-p.r*.5,z:p.r,life:Math.max(.6,1.15-s.t*.015),k,v:k==='g'?4:k==='l'?-3:1}},
    draw:(it,s)=>{const up=Math.min(1,it.age*6,it.life*6);drawMonke(it.x,it.y+it.z*(1-up)*.8,it.z*.8,it.k==='g'?'#ffc531':s.col,it.k==='l')},
    bg:()=>{bg('#3fae5a','#2a7a3e');for(let i=0;i<9;i++){const p=hole(i);E(p.x,p.y+p.r*.2,p.r*1.15,p.r*.45,0,'#1a0f06')}}})})()},
 {k:'coconut',n:'Coconut Crack',cat:'tap',cap:60,mult:1,time:25,d:'Tap each coconut 3 times to crack it open before it rolls away.',bg:'#3a2410',ic:'<circle cx="50" cy="52" r="30" fill="#6b4423"/><circle cx="42" cy="44" r="4" fill="#2a1a0c"/><circle cx="56" cy="44" r="4" fill="#2a1a0c"/><circle cx="49" cy="56" r="4" fill="#2a1a0c"/>',
  ...TAP({rate:.75,make:s=>{const z=Z()*1.2;return{x:rr(z,W-z),y:rr(100+z,H-z),z,hp:3,life:2.6,v:2}},
   draw:it=>{const sh=it.hit?rr(-3,3):0,z=it.z;C(it.x+sh,it.y,z,'#6b4423');C(it.x+sh-z*.25,it.y-z*.2,z*.12,'#2a1a0c');C(it.x+sh+z*.2,it.y-z*.2,z*.12,'#2a1a0c');C(it.x+sh,it.y+z*.15,z*.12,'#2a1a0c');
    cx.strokeStyle='#f1e6cf';cx.lineWidth=3;cx.beginPath();if(it.hp<=2){cx.moveTo(it.x-z*.6,it.y-z*.6);cx.lineTo(it.x,it.y);cx.lineTo(it.x+z*.2,it.y+z*.6)}if(it.hp<=1){cx.moveTo(it.x+z*.7,it.y-z*.3);cx.lineTo(it.x,it.y)}cx.stroke()},
   bg:()=>bg('#f2d48a','#d9a85a')})},
 // ---- catch
 {k:'roxrain',n:'Rox Rain',cat:'catch',cap:60,mult:1,time:25,d:'Slide the basket to catch falling rox. Dodge the lava rocks!',bg:'#123a44',ic:'<polygon points="50,8 70,24 62,46 38,46 30,24" fill="#5ff0ff"/><rect x="20" y="70" width="60" height="16" rx="5" fill="#8a5a2b"/>',
  ...CATCH({rate:.5,make:s=>{const k=pick([[.1,'g'],[.2,'l'],[.7,'b']]),z=Z()*.8;return{x:rr(z,W-z),y:-z,vy:rr(160,240)+s.t*4,z,k,v:k==='g'?3:k==='l'?-3:1}},draw:it=>gem(it.x,it.y,it.z,...ROXC[it.k]),bg:()=>bg('#0c2a33','#123a44')})},
 {k:'eggs',n:'Egg Catch',cat:'catch',cap:60,mult:1,lives:3,d:'Catch every egg in the nest. Drop 3 and you\'re out!',bg:'#5a7a2a',ic:'<ellipse cx="50" cy="38" rx="16" ry="21" fill="#fff"/><path d="M18 70 Q50 100 82 70Z" fill="#8a5a2b"/>',
  ...CATCH({rate:.9,missLife:true,make:s=>{const z=Z()*.7,g=R()<.1;return{x:rr(z,W-z),y:-z,vy:140+s.t*6,z,g,v:g?3:1}},
   draw:it=>E(it.x,it.y,it.z*.75,it.z,0,it.g?'#ffd23f':'#fff8ec'),bg:()=>bg('#9fd6f5','#cfeecf'),
   paddle:(s,pw,py)=>{cx.fillStyle='#8a5a2b';cx.beginPath();cx.moveTo(s.px-pw/2,py);cx.quadraticCurveTo(s.px,py+50,s.px+pw/2,py);cx.fill();cx.strokeStyle='#5a3519';cx.lineWidth=3;cx.stroke()}})},
 {k:'meteor',n:'Meteor Dodge',cat:'dodge',cap:60,mult:2,d:'Slide left and right to dodge falling meteors.',bg:'#2a1240',ic:'<circle cx="60" cy="60" r="16" fill="#ff6a1f"/><path d="M48 48 L20 20" stroke="#ffb36b" stroke-width="10" stroke-linecap="round"/>',
  ...DODGE({rate:.55,make:s=>({x:rr(0,W),y:-30,vx:rr(-30,30),vy:rr(200,300)+s.t*7,r:rr(12,26)}),
   draw:h=>{cx.strokeStyle='rgba(255,170,90,.5)';cx.lineWidth=h.r;cx.lineCap='round';cx.beginPath();cx.moveTo(h.x,h.y);cx.lineTo(h.x-h.vx*.15,h.y-h.vy*.15);cx.stroke();C(h.x,h.y,h.r,'#ff6a1f');C(h.x-h.r*.3,h.y-h.r*.3,h.r*.35,'#ffb36b')},
   bg:()=>{bg('#1a0a33','#3a1a4a');for(let i=0;i<40;i++)C((i*97)%W,(i*61)%H,1.3,'#fff');Rc(0,H-40,W,40,'#2a1a0c')}})},
 {k:'snowball',n:'Snowball Dodge',cat:'dodge',free:1,cap:60,mult:2,d:'Drag your monke around. Snowballs fly in from both sides!',bg:'#3a6f99',ic:'<circle cx="30" cy="40" r="14" fill="#fff"/><circle cx="72" cy="66" r="12" fill="#fff"/><path d="M5 40 H16 M95 66 H84" stroke="#fff" stroke-width="4"/>',
  ...DODGE({free:true,rate:.6,make:s=>{const L=R()<.5;return{x:L?-20:W+20,y:rr(90,H-20),vx:(L?1:-1)*(rr(160,260)+s.t*5),vy:rr(-30,30),r:rr(10,20)}},
   draw:h=>{C(h.x,h.y,h.r,'#fff');C(h.x-h.r*.3,h.y-h.r*.3,h.r*.3,'#e6f4ff')},bg:()=>bg('#9ccbe8','#e6f4ff')})},
 // ---- action custom
 {k:'bee',n:'Bee Chase',cat:'dodge',cap:60,mult:1.5,d:'Drag to collect flowers. More bees join the chase over time!',bg:'#6b5a08',ic:'<circle cx="30" cy="66" r="12" fill="#ff7eb6"/><circle cx="30" cy="66" r="5" fill="#ffd93b"/><ellipse cx="66" cy="38" rx="16" ry="12" fill="#ffd23f"/><rect x="60" y="27" width="5" height="22" fill="#111"/>',
  init:s=>{s.r=Math.max(16,Math.min(W,H)*.045);s.px=W/2;s.py=H/2;s.tx=s.px;s.ty=s.py;s.fl=[];s.bees=[];s.pops=[]},
  step:(s,dt)=>{const dx=s.tx-s.px,dy=s.ty-s.py,d=hyp(dx,dy),m=Math.min(d,380*dt);if(d>1){s.px+=dx/d*m;s.py+=dy/d*m}
    while(s.fl.length<3)s.fl.push({x:rr(30,W-30),y:rr(110,H-30)});
    s.fl=s.fl.filter(f=>{if(hyp(f.x-s.px,f.y-s.py)<s.r+16){s.sc++;pop(s,f.x,f.y,1);return false}return true});
    const want=1+Math.floor(s.t/6);if(s.bees.length<want){const e=ri(4);s.bees.push({x:e===0?-20:e===1?W+20:rr(0,W),y:e===2?70:e===3?H+20:rr(70,H),w:rr(0,6)})}
    const sp=70+s.t*2.2;for(const b of s.bees){b.w+=dt*3;const dx=s.px-b.x,dy=s.py-b.y,d=hyp(dx,dy)||1;b.x+=(dx/d+Math.sin(b.w)*.6)*sp*dt;b.y+=(dy/d+Math.cos(b.w)*.6)*sp*dt;if(d<s.r+10)return over('Stung!','You collected '+s.sc+' flowers')}stepPops(s,dt)},
  down:(s,q)=>{s.tx=q.x;s.ty=q.y},move:(s,q)=>{s.tx=q.x;s.ty=q.y},
  draw:s=>{bg('#7fcf6a','#4a9a3e');for(const f of s.fl){for(let a=0;a<6.28;a+=1.26)C(f.x+Math.cos(a)*9,f.y+Math.sin(a)*9,7,'#ff7eb6');C(f.x,f.y,6,'#ffd93b')}
    drawMonke(s.px,s.py,s.r,s.col);for(const b of s.bees){E(b.x,b.y,13,10,0,'#ffd23f');Rc(b.x-3,b.y-10,4,20,'#111');E(b.x-4,b.y-11,7,4,0,'rgba(255,255,255,.8)')}drawPops(s)}},
 {k:'tagchase',n:'Tag Chase',cat:'dodge',cap:60,mult:2.5,time:30,d:'You\'re it! Drag to chase the runner monke and tag it as many times as you can.',bg:'#1b4a6b',ic:'<circle cx="32" cy="58" r="16" fill="#ff6a1f"/><circle cx="70" cy="40" r="16" fill="#6b4a3a"/><path d="M48 52 L56 46" stroke="#fff" stroke-width="4"/>',
  init:s=>{s.r=Math.max(16,Math.min(W,H)*.045);s.px=W/2;s.py=H-100;s.tx=s.px;s.ty=s.py;s.tg={x:W/2,y:200,vx:0,vy:0};s.pops=[]},
  step:(s,dt)=>{const dx=s.tx-s.px,dy=s.ty-s.py,d=hyp(dx,dy),m=Math.min(d,340*dt);if(d>1){s.px+=dx/d*m;s.py+=dy/d*m}
    const t=s.tg,ax=t.x-s.px,ay=t.y-s.py,ad=hyp(ax,ay)||1,sp=150+s.sc*12;t.vx+=(ax/ad*sp-t.vx)*dt*3;t.vy+=(ay/ad*sp-t.vy)*dt*3;t.x+=t.vx*dt;t.y+=t.vy*dt;
    if(t.x<s.r||t.x>W-s.r){t.vx*=-1;t.x=Math.max(s.r,Math.min(W-s.r,t.x));t.vy+=rr(-200,200)}if(t.y<80||t.y>H-s.r){t.vy*=-1;t.y=Math.max(80,Math.min(H-s.r,t.y));t.vx+=rr(-200,200)}
    if(ad<s.r*1.8){s.sc++;pop(s,t.x,t.y,1,'Tag!');t.x=s.px<W/2?W-50:50;t.y=s.py<H/2?H-60:120;t.vx=t.vy=0}stepPops(s,dt)},
  down:(s,q)=>{s.tx=q.x;s.ty=q.y},move:(s,q)=>{s.tx=q.x;s.ty=q.y},
  draw:s=>{bg('#3fae5a','#2a7a3e');drawMonke(s.tg.x,s.tg.y,s.r,'#8e5bd6');drawMonke(s.px,s.py,s.r,s.col,true);drawPops(s)}},
 {k:'flap',n:'Monke Flap',cat:'reflex',cap:60,mult:2,d:'Tap to flap up. Fly through the gaps between the tree trunks.',bg:'#2a6a8a',ic:'<rect x="62" y="0" width="22" height="34" fill="#7a4b28"/><rect x="62" y="66" width="22" height="34" fill="#7a4b28"/><circle cx="34" cy="50" r="14" fill="#6b4a3a"/>',
  init:s=>{s.y=H/2;s.vy=0;s.pp=[];s.sp=.6;s.r=Math.min(26,Math.max(16,W*.045))},
  step:(s,dt)=>{s.vy+=1000*dt;s.y+=s.vy*dt;s.sp-=dt;const spd=170+s.t*2.5;if(s.sp<=0){s.sp=1.55;const gap=Math.max(150,230-s.t*2);s.pp.push({x:W+40,g:rr(110+gap/2,H-40-gap/2),gap,ok:0})}
    const px=W*.28;for(const p of s.pp){p.x-=spd*dt;if(!p.ok&&p.x+30<px){p.ok=1;s.sc++}if(Math.abs(p.x-px)<30+s.r*.8&&(s.y-s.r*.8<p.g-p.gap/2||s.y+s.r*.8>p.g+p.gap/2))return over('Bonk!','You passed '+s.sc+' trees')}
    s.pp=s.pp.filter(p=>p.x>-60);if(s.y>H-s.r||s.y<70)over('Splat!','You passed '+s.sc+' trees')},
  down:s=>{s.vy=-360},key:(s,k)=>{if(k===' '||k==='ArrowUp')s.vy=-360},
  draw:s=>{bg('#5fb0e8','#cfeecf');for(const p of s.pp){Rc(p.x-30,0,60,p.g-p.gap/2,'#7a4b28');Rc(p.x-30,p.g+p.gap/2,60,H,'#7a4b28');C(p.x,p.g-p.gap/2,34,'#3fae5a');C(p.x,p.g+p.gap/2+10,10,'#5a3519')}
    cx.save();cx.translate(W*.28,s.y);cx.rotate(Math.max(-.5,Math.min(.8,s.vy/600)));drawMonke(0,0,s.r,s.col);cx.restore()}},
 {k:'glide',n:'Cave Glide',cat:'reflex',cap:60,mult:1,d:'Hold to rise, let go to fall. Don\'t touch the cave walls!',bg:'#1a1a2a',ic:'<path d="M0 0 H100 V22 Q70 34 50 20 Q30 10 0 30Z M0 100 H100 V74 Q70 64 50 80 Q30 90 0 70Z" fill="#4a3a5a"/><circle cx="40" cy="50" r="10" fill="#6b4a3a"/>',
  hud:s=>Math.floor(s.sc)+' m',
  init:s=>{s.y=H/2;s.vy=0;s.hold=false;s.cols=[];const cw=10;let mid=H/2;for(let x=0;x<=W+cw;x+=cw)s.cols.push({top:mid-170,bot:mid+170});s.mid=H/2;s.off=0;s.r=Math.min(22,Math.max(14,W*.04))},
  step:(s,dt)=>{s.vy+=(s.hold?-900:900)*dt;s.vy=Math.max(-360,Math.min(360,s.vy));s.y+=s.vy*dt;const spd=180+s.t*4;s.off+=spd*dt;s.sc+=spd*dt/40;
    const cw=10;while(s.off>=cw){s.off-=cw;s.cols.shift();const gap=Math.max(120,340-s.t*4);s.mid+=rr(-14,14);s.mid=Math.max(80+gap/2,Math.min(H-10-gap/2,s.mid));s.cols.push({top:s.mid-gap/2,bot:s.mid+gap/2})}
    const c=s.cols[Math.floor(W*.25/cw)];if(c&&(s.y-s.r*.8<c.top||s.y+s.r*.8>c.bot))over('Crashed!','You glided '+Math.floor(s.sc)+' m')},
  down:s=>{s.hold=true},up:s=>{s.hold=false},
  draw:s=>{bg('#2a2a3a');cx.fillStyle='#4a3a5a';s.cols.forEach((c,i)=>{const x=i*10-s.off;cx.fillRect(x,0,11,c.top);cx.fillRect(x,c.bot,11,H)});drawMonke(W*.25,s.y,s.r,s.col);if(s.hold)C(W*.25-s.r,s.y+s.r,6,'#ff6a1f')}},
 {k:'jump',n:'Jungle Jump',cat:'reflex',cap:60,mult:2,d:'Tap to jump over the rolling logs.',bg:'#2a5a20',ic:'<rect x="56" y="64" width="34" height="22" rx="8" fill="#7a4b28"/><circle cx="28" cy="38" r="14" fill="#6b4a3a"/><rect x="0" y="86" width="100" height="14" fill="#3a7a2a"/>',
  init:s=>{s.gy=H*.75;s.y=s.gy;s.vy=0;s.ob=[];s.sp=1;s.r=Math.min(26,Math.max(16,W*.045))},
  step:(s,dt)=>{s.vy+=1700*dt;s.y+=s.vy*dt;if(s.y>s.gy-s.r){s.y=s.gy-s.r;s.vy=0}const spd=270+s.t*7;s.sp-=dt;if(s.sp<=0){s.sp=rr(.85,1.7)*(320/spd)*1.4;const h=rr(26,48);s.ob.push({x:W+40,w:rr(30,52),h,ok:0})}
    const px=W*.22;for(const o of s.ob){o.x-=spd*dt;if(!o.ok&&o.x+o.w<px-s.r){o.ok=1;s.sc++}if(px+s.r*.75>o.x&&px-s.r*.75<o.x+o.w&&s.y+s.r*.75>s.gy-o.h)return over('Tripped!','You jumped '+s.sc+' logs')}s.ob=s.ob.filter(o=>o.x>-80)},
  down:s=>{if(s.y>=s.gy-s.r-1)s.vy=-640},key:(s,k)=>{if((k===' '||k==='ArrowUp')&&s.y>=s.gy-s.r-1)s.vy=-640},
  draw:s=>{bg('#5fb0e8','#9fd6a0');Rc(0,s.gy,W,H-s.gy,'#3a7a2a');Rc(0,s.gy,W,8,'#5cc46a');for(const o of s.ob){Rc(o.x,s.gy-o.h,o.w,o.h,'#7a4b28',10);C(o.x+o.w-6,s.gy-o.h/2,o.h*.3,'#a8703a')}drawMonke(W*.22,s.y,s.r,s.col)}},
 {k:'stop',n:'Perfect Stop',cat:'reflex',cap:50,mult:3,lives:3,d:'Tap when the slider is in the green zone. It gets faster and smaller!',bg:'#1d4a2c',ic:'<rect x="8" y="40" width="84" height="20" rx="10" fill="#244d34"/><rect x="44" y="40" width="20" height="20" fill="#5fe07a"/><rect x="30" y="30" width="6" height="40" fill="#fff"/>',
  init:s=>{s.p=0;s.dir=1;s.z=rr(.25,.75);s.w=.25},
  step:(s,dt)=>{s.p+=s.dir*dt*(.55+s.sc*.07);if(s.p>1){s.p=1;s.dir=-1}if(s.p<0){s.p=0;s.dir=1}},
  down:s=>{if(Math.abs(s.p-s.z)<s.w/2){s.sc++;s.z=rr(.15,.85);s.w=Math.max(.05,.25-s.sc*.014);pop(s,W/2,H*.4,1,'Perfect!')}else lose(s)},
  draw:s=>{bg('#1d4a2c','#0f2a1c');const x0=W*.08,w=W*.84,y=H*.55;Rc(x0,y-24,w,48,'#244d34',24);Rc(x0+w*(s.z-s.w/2),y-24,w*s.w,48,'#5fe07a',6);Rc(x0+w*s.p-4,y-40,8,80,'#fff',4);Tx('Level '+(s.sc+1),W/2,H*.3,34,'#fff');drawPops(s);stepPops(s,.016);flash(s)}},
 {k:'stack',n:'Tower Stack',cat:'reflex',cap:60,mult:3,d:'Tap to drop each block. Only the overlapping part stays!',bg:'#3a2a5a',ic:'<rect x="20" y="70" width="60" height="16" fill="#ff6a1f"/><rect x="26" y="52" width="50" height="16" fill="#2f8fd8"/><rect x="34" y="34" width="40" height="16" fill="#3fae5a"/>',
  init:s=>{s.bh=30;const w=W*.6;s.L=[{x:(W-w)/2,w}];s.cur={x:0,w,dir:1}},
  step:(s,dt)=>{const c=s.cur;c.x+=c.dir*(200+s.sc*12)*dt;if(c.x+c.w>W){c.x=W-c.w;c.dir=-1}if(c.x<0){c.x=0;c.dir=1}},
  down:s=>{const p=s.L[s.L.length-1],c=s.cur,l=Math.max(c.x,p.x),r=Math.min(c.x+c.w,p.x+p.w);if(r-l<=2)return over('Toppled!','You stacked '+s.sc+' blocks');
    s.L.push({x:l,w:r-l});s.sc++;s.cur={x:R()<.5?0:W-(r-l),w:r-l,dir:R()<.5?1:-1}},
  draw:s=>{bg('#3a2a5a','#1a1030');const base=H-60,cam=Math.max(0,s.L.length-10)*s.bh,cols=['#ff6a1f','#2f8fd8','#3fae5a','#e8c53a','#8e5bd6','#ee6fa8'];
    s.L.forEach((b,i)=>{const y=base-i*s.bh+cam;if(y>-s.bh&&y<H)Rc(b.x,y,b.w,s.bh-2,cols[i%6],4)});
    Rc(s.cur.x,base-s.L.length*s.bh+cam,s.cur.w,s.bh-2,cols[s.L.length%6],4)}},
 // ---- brain
 {k:'simon',n:'Monke Says',cat:'brain',cap:60,mult:5,d:'Watch the pads light up, then tap them back in the same order.',bg:'#2a1a4a',ic:'<rect x="10" y="10" width="38" height="38" rx="8" fill="#d94a3c"/><rect x="52" y="10" width="38" height="38" rx="8" fill="#2f8fd8"/><rect x="10" y="52" width="38" height="38" rx="8" fill="#3fae5a"/><rect x="52" y="52" width="38" height="38" rx="8" fill="#e8c53a"/>',
  hud:s=>'Round '+(s.sc+1),
  init:s=>{s.seq=[ri(4)];s.ph='show';s.i=0;s.tm=.6;s.lit=-1;s.pos=0},
  step:(s,dt)=>{s.tm-=dt;if(s.ph==='show'){if(s.tm<=0){if(s.lit>=0){s.lit=-1;s.tm=.18;s.i++}else if(s.i<s.seq.length){s.lit=s.seq[s.i];s.tm=Math.max(.28,.55-s.sc*.02)}else{s.ph='in';s.pos=0}}}else if(s.lit>=0&&s.tm<=0)s.lit=-1},
  down:(s,q)=>{if(s.ph!=='in')return;const sz=Math.min(W,H-160)*.42,x0=W/2-sz-6,y0=H/2-sz-6+30;const c=q.x<W/2?0:1,r=q.y<y0+sz+6?0:1,pad=r*2+c;
    if(q.x<x0||q.x>x0+sz*2+12||q.y<y0||q.y>y0+sz*2+12)return;s.lit=pad;s.tm=.18;
    if(pad!==s.seq[s.pos])return over('Wrong pad!','You remembered '+s.sc+' rounds');s.pos++;if(s.pos>=s.seq.length){s.sc++;s.seq.push(ri(4));s.ph='show';s.i=0;s.tm=.8;s.lit=-1}},
  draw:s=>{bg('#2a1a4a','#140a26');const sz=Math.min(W,H-160)*.42,x0=W/2-sz-6,y0=H/2-sz-6+30,cols=[['#7a1f18','#ff5a4a'],['#123f66','#5fb0ff'],['#1f5a2a','#5fe07a'],['#6b5a08','#ffe066']];
    for(let p=0;p<4;p++)Rc(x0+(p%2)*(sz+12),y0+Math.floor(p/2)*(sz+12),sz,sz,cols[p][s.lit===p?1:0],18);Tx(s.ph==='show'?'Watch…':'Your turn!',W/2,y0-30,26,'#fff')}},
 {k:'math',n:'Quick Math',cat:'brain',cap:50,mult:2,time:30,d:'Solve as many sums as you can. Wrong answers cost 3 seconds.',bg:'#1b3a6b',ic:'<text x="50" y="62" font-size="42" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="900">7+5</text>',
  init:s=>{mathQ(s);s.pops=[]},step:(s,dt)=>stepPops(s,dt),
  down:(s,q)=>{const v=hitBtn(s,q);if(v===undefined)return;if(v===s.q.ans){s.sc++;pop(s,W/2,H*.3,1)}else{s.left-=3;s.flash=.3}mathQ(s)},
  draw:s=>{bg('#1b3a6b','#0f2040');s.btns=[];Tx(s.q.t+' = ?',W/2,H*.3,Math.min(64,W*.13),'#fff');const bw=Math.min(W*.28,150),gap=(W-bw*3)/4;s.q.opts.forEach((o,i)=>btn(s,gap+i*(bw+gap),H*.55,bw,80,String(o),o,'#2f8fd8'));drawPops(s);flash(s)}},
 {k:'clash',n:'Color Clash',cat:'brain',cap:50,mult:2,time:30,d:'Does the word match the colour it\'s painted in? Wrong answers cost 3 seconds.',bg:'#3a1a3a',ic:'<text x="50" y="60" font-size="30" text-anchor="middle" fill="#4b9bff" font-family="sans-serif" font-weight="900">RED</text>',
  init:s=>{clashQ(s);s.pops=[]},step:(s,dt)=>stepPops(s,dt),
  down:(s,q)=>{const v=hitBtn(s,q);if(v===undefined)return;if(v===s.q.m){s.sc++;pop(s,W/2,H*.25,1)}else{s.left-=3;s.flash=.3}clashQ(s)},
  draw:s=>{bg('#2a1a3a','#140a1a');s.btns=[];Tx(CLR[s.q.w][0],W/2,H*.35,Math.min(80,W*.16),CLR[s.q.c][1]);const bw=Math.min(W*.4,200);btn(s,W/2-bw-10,H*.6,bw,80,'Match',true,'#3fae5a');btn(s,W/2+10,H*.6,bw,80,'No match',false,'#d94a3c');drawPops(s);flash(s)}},
 {k:'oddout',n:'Odd Monke Out',cat:'brain',cap:60,mult:3,time:30,d:'One monke is a slightly different colour. Find it! Wrong taps cost 3 seconds.',bg:'#2a4a3a',ic:'<circle cx="30" cy="30" r="14" fill="#6b4a3a"/><circle cx="70" cy="30" r="14" fill="#6b4a3a"/><circle cx="30" cy="70" r="14" fill="#8a6a5a"/><circle cx="70" cy="70" r="14" fill="#6b4a3a"/>',
  init:s=>{s.lv=()=>{s.n=Math.min(7,2+Math.floor(s.sc/2));s.odd=ri(s.n*s.n);s.h=ri(360);s.dl=Math.max(5,32-s.sc*2)};s.lv();s.pops=[]},step:(s,dt)=>stepPops(s,dt),
  down:(s,q)=>{const sz=Math.min(W-30,H-170)/s.n,x0=(W-sz*s.n)/2,y0=100+(H-120-sz*s.n)/2,c=Math.floor((q.x-x0)/sz),r=Math.floor((q.y-y0)/sz);if(c<0||r<0||c>=s.n||r>=s.n)return;
    if(r*s.n+c===s.odd){s.sc++;pop(s,q.x,q.y,1);s.lv()}else{s.left-=3;s.flash=.3}},
  draw:s=>{bg('#2a4a3a','#142a1a');const sz=Math.min(W-30,H-170)/s.n,x0=(W-sz*s.n)/2,y0=100+(H-120-sz*s.n)/2;
    for(let i=0;i<s.n*s.n;i++)drawMonke(x0+(i%s.n+.5)*sz,y0+(Math.floor(i/s.n)+.5)*sz,sz*.4,`hsl(${s.h},45%,${i===s.odd?45+s.dl/2:45}%)`);drawPops(s);flash(s)}},
 {k:'memory',n:'Memory Flip',cat:'brain',cap:60,mult:5,time:60,d:'Flip two cards at a time and find all the matching pairs.',bg:'#4a2a1a',ic:'<rect x="10" y="20" width="36" height="56" rx="6" fill="#ff6a1f"/><rect x="54" y="20" width="36" height="56" rx="6" fill="#f3f7ee"/><circle cx="72" cy="48" r="10" fill="#2f8fd8"/>',
  init:s=>{s.deal=()=>{const a=[0,0,1,1,2,2,3,3,4,4,5,5].sort(()=>R()-.5);s.cards=a.map(v=>({v,up:0,done:0}));s.open=[];s.wait=0};s.deal()},
  step:(s,dt)=>{if(s.wait>0){s.wait-=dt;if(s.wait<=0){for(const i of s.open)s.cards[i].up=0;s.open=[]}}},
  down:(s,q)=>{if(s.wait>0)return;const cw=Math.min((W-40)/4,(H-160)/3*.72),ch=cw/.72,x0=(W-cw*4-30)/2,y0=110;const c=Math.floor((q.x-x0)/(cw+10)),r=Math.floor((q.y-y0)/(ch+10));
    if(c<0||c>3||r<0||r>2)return;const i=r*4+c,k=s.cards[i];if(k.up||k.done)return;k.up=1;s.open.push(i);
    if(s.open.length===2){const[a,b]=s.open;if(s.cards[a].v===s.cards[b].v){s.cards[a].done=s.cards[b].done=1;s.sc++;s.open=[];if(s.cards.every(k=>k.done))setTimeout(()=>gs===s&&s.deal(),500)}else s.wait=.7}},
  draw:s=>{bg('#4a2a1a','#2a1a0c');const cw=Math.min((W-40)/4,(H-160)/3*.72),ch=cw/.72,x0=(W-cw*4-30)/2,y0=110,cols=['#d94a3c','#2f8fd8','#3fae5a','#e8c53a','#8e5bd6','#ee6fa8'];
    s.cards.forEach((k,i)=>{const x=x0+(i%4)*(cw+10),y=y0+Math.floor(i/4)*(ch+10);if(k.up||k.done){Rc(x,y,cw,ch,k.done?'#cfeecf':'#f3f7ee',10);gem(x+cw/2,y+ch/2,cw*.28,cols[k.v],'#0004')}else{Rc(x,y,cw,ch,'#ff6a1f',10);C(x+cw/2,y+ch/2,cw*.15,'#ffb36b')}})}},
 {k:'count',n:'Rox Count',cat:'brain',cap:50,mult:5,d:'Rox flash on screen for a moment. How many were there? 10 rounds.',bg:'#0c3442',ic:'<polygon points="30,20 42,30 38,44 22,44 18,30" fill="#5ff0ff"/><polygon points="70,40 82,50 78,64 62,64 58,50" fill="#5ff0ff"/><polygon points="40,62 52,72 48,86 32,86 28,72" fill="#5ff0ff"/>',
  hud:s=>'Round '+Math.min(10,s.round+1)+'/10',
  init:s=>{s.round=0;s.next=()=>{const n=3+ri(4+Math.min(8,s.round));s.n=n;s.pts=[];let tries=0;while(s.pts.length<n&&tries++<500){const p={x:rr(40,W-40),y:rr(120,H-60)};if(s.pts.every(o=>hyp(o.x-p.x,o.y-p.y)>56))s.pts.push(p)}s.n=s.pts.length;s.ph='show';s.tm=Math.max(.7,1.4-s.round*.06);const o=new Set([s.n]);while(o.size<4)o.add(Math.max(1,s.n+ri(7)-3));s.opts=[...o].sort((a,b)=>a-b)};s.next();s.pops=[]},
  step:(s,dt)=>{stepPops(s,dt);if(s.ph==='show'){s.tm-=dt;if(s.tm<=0)s.ph='ask'}},
  down:(s,q)=>{if(s.ph!=='ask')return;const v=hitBtn(s,q);if(v===undefined)return;if(v===s.n){s.sc++;pop(s,W/2,H*.3,1,'Correct!')}else pop(s,W/2,H*.3,-1,'It was '+s.n);s.round++;if(s.round>=10)return over('All rounds done!','You got '+s.sc+' of 10 right');s.next()},
  draw:s=>{bg('#0c2a33','#123a44');s.btns=[];if(s.ph==='show')for(const p of s.pts)gem(p.x,p.y,22,...ROXC.b);else{Tx('How many rox?',W/2,H*.35,32,'#fff');const bw=Math.min((W-50)/4,110);s.opts.forEach((o,i)=>btn(s,(W-bw*4-30)/2+i*(bw+10),H*.5,bw,74,String(o),o,'#1aa9c9'))}drawPops(s)}},
 // ---- reflex
 {k:'quickdraw',n:'Quick Draw',cat:'reflex',cap:50,mult:1,d:'Wait for GO, then tap as fast as you can. Tap too early and you lose the round. 5 rounds.',bg:'#5a1a08',ic:'<circle cx="50" cy="50" r="34" fill="#5fe07a"/><text x="50" y="60" font-size="28" text-anchor="middle" fill="#04220f" font-family="sans-serif" font-weight="900">GO</text>',
  hud:s=>'Round '+Math.min(5,s.round+1)+'/5',
  init:s=>{s.round=0;s.ph='wait';s.tm=rr(1.5,3.8);s.msg=''},
  step:(s,dt)=>{s.tm-=dt;if(s.ph==='wait'&&s.tm<=0){s.ph='go';s.go=performance.now()}else if(s.ph==='res'&&s.tm<=0){s.round++;if(s.round>=5)return over('Showdown over!','You scored '+s.sc+' points');s.ph='wait';s.tm=rr(1.5,3.8)}},
  down:s=>{if(s.ph==='wait'){s.ph='res';s.tm=1.1;s.msg='Too early!'}else if(s.ph==='go'){const ms=Math.round(performance.now()-s.go),p=ms<250?10:ms<330?7:ms<450?4:1;s.sc+=p;s.ph='res';s.tm=1.1;s.msg=ms+' ms  +'+p}},
  draw:s=>{bg(s.ph==='go'?'#1f7a3a':s.ph==='res'?'#2a2a3a':'#6b1a10');Tx(s.ph==='go'?'GO!':s.ph==='res'?s.msg:'Wait…',W/2,H/2,Math.min(72,W*.14),'#fff')}},
 {k:'slice',n:'Rox Slice',cat:'tap',cap:60,mult:1,time:30,d:'Swipe to slice rox flying through the air. Slicing a lava bomb costs 5!',bg:'#3a1a4a',ic:'<polygon points="40,20 60,34 54,58 30,58 24,34" fill="#5ff0ff"/><path d="M10 80 L90 20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
  init:s=>{s.it=[];s.sp=.3;s.trail=[];s.pops=[];s.g=H*1.1},
  step:(s,dt)=>{s.sp-=dt;if(s.sp<=0){s.sp=rr(.35,.75)/(1+s.t/40);const k=pick([[.1,'g'],[.18,'l'],[.72,'b']]),hgt=rr(H*.45,H*.8);s.it.push({x:rr(W*.15,W*.85),y:H+20,vx:rr(-90,90),vy:-Math.sqrt(2*s.g*hgt),z:Z(),k,v:k==='g'?3:k==='l'?-5:1})}
    for(const it of s.it){it.vy+=s.g*dt;it.x+=it.vx*dt;it.y+=it.vy*dt}s.it=s.it.filter(it=>!it.cut&&it.y<H+60);for(const t of s.trail)t.a-=dt*3;s.trail=s.trail.filter(t=>t.a>0);stepPops(s,dt)},
  down:(s,q)=>{s.last=q},up:s=>{s.last=null},
  move:(s,q,pressed)=>{if(!pressed||!s.last){s.last=pressed?q:null;return}const a=s.last;s.trail.push({a:1,x1:a.x,y1:a.y,x2:q.x,y2:q.y});
    for(const it of s.it){const dx=q.x-a.x,dy=q.y-a.y,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((it.x-a.x)*dx+(it.y-a.y)*dy)/L));if(hyp(a.x+t*dx-it.x,a.y+t*dy-it.y)<it.z){it.cut=1;s.sc=Math.max(0,s.sc+it.v);pop(s,it.x,it.y,it.v)}}s.last=q},
  draw:s=>{bg('#3a1a4a','#1a0a26');for(const it of s.it)if(it.k==='l'){C(it.x,it.y,it.z,'#222');C(it.x,it.y,it.z*.55,'#ff5a1a');Rc(it.x-2,it.y-it.z-10,4,10,'#888')}else gem(it.x,it.y,it.z,...ROXC[it.k]);
    cx.lineCap='round';for(const t of s.trail){cx.strokeStyle=`rgba(255,255,255,${t.a})`;cx.lineWidth=6*t.a;cx.beginPath();cx.moveTo(t.x1,t.y1);cx.lineTo(t.x2,t.y2);cx.stroke()}drawPops(s)}},
 {k:'juggle',n:'Coconut Juggle',cat:'catch',cap:60,mult:2,d:'Slide the paddle to keep the coconuts bouncing. More coconuts join in!',bg:'#3a5a7a',ic:'<circle cx="50" cy="34" r="16" fill="#6b4423"/><rect x="22" y="76" width="56" height="12" rx="6" fill="#ff6a1f"/>',
  init:s=>{s.px=W/2;s.b=[{x:W/2,y:H*.3,vx:rr(-80,80),vy:0,r:22}]},
  step:(s,dt)=>{const pw=Math.min(140,W*.3),py=H-60;for(const b of s.b){b.vy+=620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<b.r||b.x>W-b.r){b.vx*=-1;b.x=Math.max(b.r,Math.min(W-b.r,b.x))}
      if(b.vy>0&&b.y+b.r>py&&b.y<py+12&&Math.abs(b.x-s.px)<pw/2+b.r*.5){b.vy=-rr(560,660);b.vx+=(b.x-s.px)*3;b.vx=Math.max(-300,Math.min(300,b.vx));s.sc++;if(s.sc===10||s.sc===30)s.b.push({x:rr(60,W-60),y:100,vx:rr(-80,80),vy:0,r:22})}
      if(b.y>H+b.r)return over('Dropped it!','You bounced '+s.sc+' times')}},
  down:(s,q)=>{s.px=q.x},move:(s,q)=>{s.px=q.x},
  draw:s=>{bg('#5fb0e8','#f2d48a');const pw=Math.min(140,W*.3);for(const b of s.b){C(b.x,b.y,b.r,'#6b4423');C(b.x-6,b.y-5,3,'#2a1a0c');C(b.x+5,b.y-5,3,'#2a1a0c');C(b.x,b.y+4,3,'#2a1a0c')}Rc(s.px-pw/2,H-60,pw,14,'#ff6a1f',7)}},
 {k:'snake',n:'Vine Snake',cat:'reflex',cap:60,mult:3,d:'Tap where you want the vine to turn. Eat bananas to grow. Don\'t hit the walls or yourself!',bg:'#1d4a2c',ic:'<path d="M14 70 H50 V34 H82" stroke="#3fae5a" stroke-width="14" fill="none" stroke-linejoin="round"/><ellipse cx="82" cy="70" rx="10" ry="6" fill="#ffd93b"/>',
  init:s=>{s.cs=Math.floor(Math.min(W/14,(H-100)/20));s.cols=Math.floor(W/s.cs);s.rows=Math.floor((H-90)/s.cs);s.y0=H-s.rows*s.cs-4;s.x0=(W-s.cols*s.cs)/2;
    const cy=Math.floor(s.rows/2);s.sn=[{x:4,y:cy},{x:3,y:cy},{x:2,y:cy}];s.dir={x:1,y:0};s.nd=s.dir;s.tm=0;s.food=null;s.place=()=>{do{s.food={x:ri(s.cols),y:ri(s.rows)}}while(s.sn.some(p=>p.x===s.food.x&&p.y===s.food.y))};s.place()},
  step:(s,dt)=>{s.tm+=dt;const iv=Math.max(.08,.17-s.sc*.004);if(s.tm<iv)return;s.tm=0;s.dir=s.nd;const h=s.sn[0],n={x:h.x+s.dir.x,y:h.y+s.dir.y};
    if(n.x<0||n.y<0||n.x>=s.cols||n.y>=s.rows||s.sn.some(p=>p.x===n.x&&p.y===n.y))return over('Tangled!','Your vine ate '+s.sc+' bananas');s.sn.unshift(n);if(n.x===s.food.x&&n.y===s.food.y){s.sc++;s.place()}else s.sn.pop()},
  down:(s,q)=>{const h=s.sn[0],hx=s.x0+(h.x+.5)*s.cs,hy=s.y0+(h.y+.5)*s.cs,dx=q.x-hx,dy=q.y-hy;let d=Math.abs(dx)>Math.abs(dy)?{x:Math.sign(dx),y:0}:{x:0,y:Math.sign(dy)};if(d.x===-s.dir.x&&d.y===-s.dir.y)return;if(d.x||d.y)s.nd=d},
  key:(s,k)=>{const m={ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1}}[k];if(m&&!(m.x===-s.dir.x&&m.y===-s.dir.y))s.nd=m},
  draw:s=>{bg('#0f2a1c');Rc(s.x0,s.y0,s.cols*s.cs,s.rows*s.cs,'#1d4a2c',8);E(s.x0+(s.food.x+.5)*s.cs,s.y0+(s.food.y+.5)*s.cs,s.cs*.45,s.cs*.25,-.5,'#ffd93b');
    s.sn.forEach((p,i)=>Rc(s.x0+p.x*s.cs+1,s.y0+p.y*s.cs+1,s.cs-2,s.cs-2,i?'#3fae5a':'#5fe07a',5))}},
 {k:'shake',n:'Tree Shake',cat:'tap',cap:40,mult:.5,time:10,d:'Tap as fast as you can for 10 seconds to shake bananas loose!',bg:'#2e4a0c',ic:'<circle cx="50" cy="36" r="30" fill="#3fae5a"/><rect x="44" y="56" width="12" height="40" fill="#7a4b28"/><ellipse cx="30" cy="80" rx="8" ry="4" fill="#ffd93b"/>',
  init:s=>{s.fall=[];s.wob=0},
  step:(s,dt)=>{s.wob=Math.max(0,s.wob-dt*4);for(const f of s.fall){f.vy+=900*dt;f.y+=f.vy*dt;f.r+=f.vr*dt}s.fall=s.fall.filter(f=>f.y<H+20)},
  down:s=>{s.sc++;s.wob=1;s.fall.push({x:W/2+rr(-W*.3,W*.3),y:H*.3,vy:rr(-100,0),r:0,vr:rr(-6,6)})},
  draw:s=>{bg('#9fd6f5','#cfeecf');const w=Math.sin(s.t*40)*8*s.wob;Rc(W/2-24,H*.4,48,H*.6,'#7a4b28');C(W/2+w,H*.3,Math.min(W*.42,220),'#3fae5a');C(W/2-60+w,H*.24,Math.min(W*.2,100),'#5cc46a');
    for(const f of s.fall){cx.save();cx.translate(f.x,f.y);cx.rotate(f.r);E(0,0,16,7,0,'#ffd93b');cx.restore()}Tx(s.sc+' shakes',W/2,H-60,40,'#2a1a0c')}},
 {k:'drum',n:'Drum Beat',cat:'reflex',cap:60,mult:1,lives:5,d:'Tap a lane when its note hits the line. Missed notes cost a life.',bg:'#3a1a2a',ic:'<rect x="8" y="10" width="18" height="80" fill="#2a1a3a"/><rect x="30" y="10" width="18" height="80" fill="#2a1a3a"/><rect x="52" y="10" width="18" height="80" fill="#2a1a3a"/><rect x="74" y="10" width="18" height="80" fill="#2a1a3a"/><rect x="30" y="40" width="18" height="12" rx="4" fill="#ff6a1f"/><rect x="0" y="72" width="100" height="4" fill="#fff"/>',
  init:s=>{s.n=[];s.sp=.6;s.pops=[];s.lit=[0,0,0,0]},
  step:(s,dt)=>{s.sp-=dt;const spd=230+s.t*5,ly=H-120;if(s.sp<=0){s.sp=rr(.4,.7)/(1+s.t/45);s.n.push({l:ri(4),y:60})}for(const n of s.n){n.y+=spd*dt;if(!n.gone&&n.y>ly+60){n.gone=1;lose(s,'Out of rhythm!')}}
    s.n=s.n.filter(n=>!n.gone);s.lit=s.lit.map(v=>Math.max(0,v-dt*4));stepPops(s,dt)},
  down:(s,q)=>{const l=Math.min(3,Math.floor(q.x/(W/4))),ly=H-120;s.lit[l]=1;let best=null;for(const n of s.n)if(n.l===l&&Math.abs(n.y-ly)<70&&(!best||Math.abs(n.y-ly)<Math.abs(best.y-ly)))best=n;
    if(best){const d=Math.abs(best.y-ly),p=d<28?2:1;best.gone=1;s.sc+=p;pop(s,(l+.5)*W/4,ly-40,p,p>1?'Perfect!':'Good')}},
  draw:s=>{bg('#2a1030','#140818');const lw=W/4,ly=H-120,cols=['#ff6a1f','#5ff0ff','#5fe07a','#ffd23f'];for(let l=0;l<4;l++){Rc(l*lw+3,70,lw-6,H-80,`rgba(255,255,255,${.04+s.lit[l]*.15})`,8)}
    Rc(0,ly-3,W,6,'#fff');for(const n of s.n)Rc(n.l*lw+10,n.y-14,lw-20,28,cols[n.l],10);drawPops(s);flash(s)}},
 {k:'sort',n:'Gem Sort',cat:'brain',cap:60,mult:1.5,lives:3,d:'Blue rox go left, gold rox go right. Tap the side before they hit the floor!',bg:'#1a2a4a',ic:'<polygon points="22,30 34,40 30,54 14,54 10,40" fill="#5ff0ff"/><polygon points="78,30 90,40 86,54 70,54 66,40" fill="#ffd23f"/><path d="M50 20 V80" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>',
  init:s=>{s.g=[];s.sp=.3;s.fly=[];s.pops=[]},
  step:(s,dt)=>{s.sp-=dt;if(s.sp<=0){s.sp=1.15/(1+s.t/30);s.g.push({k:R()<.5?'b':'g',y:60})}const spd=90+s.t*4;for(const g of s.g){g.y+=spd*dt;if(g.y>H-30){g.gone=1;lose(s,'Gems hit the floor!')}}s.g=s.g.filter(g=>!g.gone);
    for(const f of s.fly){f.x+=f.vx*dt;f.a-=dt*2}s.fly=s.fly.filter(f=>f.a>0);stepPops(s,dt)},
  down:(s,q)=>{if(!s.g.length)return;const g=s.g.reduce((a,b)=>b.y>a.y?b:a),L=q.x<W/2;s.g=s.g.filter(x=>x!==g);s.fly.push({x:W/2,y:g.y,vx:L?-500:500,k:g.k,a:1});
    if((g.k==='b')===L){s.sc++;pop(s,W/2,g.y,1)}else lose(s,'Wrong side!')},
  draw:s=>{bg('#1a2a4a','#0a1426');Rc(0,0,W/2,H,'rgba(95,240,255,.07)');Rc(W/2,0,W/2,H,'rgba(255,210,63,.07)');Tx('BLUE',W*.25,H-50,28,'#5ff0ff');Tx('GOLD',W*.75,H-50,28,'#ffd23f');
    for(const g of s.g)gem(W/2,g.y,24,...ROXC[g.k]);for(const f of s.fly){cx.globalAlpha=f.a;gem(f.x,f.y,24,...ROXC[f.k])}cx.globalAlpha=1;drawPops(s);flash(s)}},
];
const CATS=[['all','All'],['tap','Tap'],['catch','Catch'],['dodge','Dodge'],['reflex','Reflex'],['brain','Brain']];

/* ---- engine ---- */
function startGame(k){
  gd=GAMES.find(g=>g.k===k);if(!gd)return;gk=k;gameOn=true;GM.classList.add('on');$('gend').classList.remove('on');fit();
  gs={t:0,sc:0,over:false,ready:1.4,left:gd.time||0,lives:gd.lives||0,col:safeColor(myP()?.color),btns:[],flash:0};
  gd.init&&gd.init(gs);
  $('gstart').innerHTML=`<div>${esc(gd.n)}<small>${esc(gd.d)}</small></div>`;
  last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
}
function over(title,sub){
  if(!gs||gs.over)return;gs.over=true;const n=Math.max(0,Math.min(gd.cap,Math.floor(gs.sc*gd.mult)));earned=n;const p=myP();
  $('geT').textContent=title;$('geS').textContent=sub;$('geR').innerHTML=ROX+'+'+n;
  $('geN').textContent=p&&db?'':'You\'re offline, so this round was practice.';
  $('geC').disabled=!(p&&db)||n<=0;$('gend').classList.add('on');
  const sc=Math.floor(gs.sc);
  if(p&&db&&sc>((p.best?.[gk])|0))db.doc('players/'+me).update({best:{...(p.best||{}),[gk]:sc}}).catch(()=>{});
}
function closeGame(){gameOn=false;cancelAnimationFrame(raf);GM.classList.remove('on');render()}
$('gQuit').onclick=closeGame;
$('geA').onclick=()=>startGame(gk);
$('geC').onclick=async()=>{$('geC').disabled=true;const p=myP();try{await db.doc('players/'+me).update({rox:(p.rox|0)+earned});toast('+'+earned+' shiny rox!')}catch(e){toast('Could not save rox.')}closeGame()};
function pt(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
let pressed=false;
cv.addEventListener('pointerdown',e=>{pressed=true;if(!gs||gs.over||gs.ready>0)return;cv.setPointerCapture?.(e.pointerId);gd.down&&gd.down(gs,pt(e))});
cv.addEventListener('pointermove',e=>{if(!gs||gs.over||gs.ready>0)return;gd.move&&gd.move(gs,pt(e),pressed&&e.buttons!==0)});
addEventListener('pointerup',e=>{pressed=false;if(gs&&!gs.over&&gd?.up)gd.up(gs,gameOn?pt(e):null)});
addEventListener('pointercancel',()=>{pressed=false;if(gs&&!gs.over&&gd?.up)gd.up(gs,null)});
addEventListener('keydown',e=>{if(!gameOn||!gs||gs.over||gs.ready>0||!gd.key)return;gd.key(gs,e.key);if(e.key===' ')e.preventDefault()});
function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(gs&&!gs.over){if(gs.ready>0){gs.ready-=dt;if(gs.ready<=0)$('gstart').innerHTML=''}else{gs.t+=dt;
    if(gd.time){gs.left-=dt;if(gs.left<=0){gs.left=0;over('Time\'s up!','Score: '+Math.floor(gs.sc))}}
    if(!gs.over)gd.step&&gd.step(gs,dt)}}
  try{gs.btns=[];gd.draw(gs)}catch(e){}
  if(gs){$('gL').textContent=(gd.time?Math.ceil(gs.left)+'s  ':'')+(gd.hud?gd.hud(gs):'Score '+Math.floor(gs.sc))+(gd.lives?'  '+'♥'.repeat(Math.max(0,gs.lives)):'');$('gR').innerHTML=ROX+Math.max(0,Math.min(gd.cap,Math.floor(gs.sc*gd.mult)))}
  raf=requestAnimationFrame(loop);
}

/* ================= auth + boot ================= */
let devOpen=false,booted=false,adminUids=[];
const BAD=/\b(f+u+c+k+\w*|s+h+i+t+\w*|b+i+t+c+h+\w*|a+s+s+h+o+l+e+\w*|d+i+c+k+\w*|p+u+s+s+y+|c+u+n+t+\w*|w+h+o+r+e+\w*|s+l+u+t+\w*|n+i+g+g+\w*|f+a+g+\w*|r+e+t+a+r+d+\w*|b+a+s+t+a+r+d+\w*)\b/gi;
const clean=t=>String(t).replace(BAD,w=>w[0]+'*'.repeat(Math.max(2,w.length-1)));
function showAuth(){
  const host=$('authHost');let mode='in';
  const draw=(msg='',ok=false)=>{host.innerHTML=`<div class="sign" role="dialog" aria-label="Log in"><div class="wrap">
  <h1>Monke Rox</h1><p class="tag">Log in or create an account to play with everyone.</p>
  <div class="hero" style="padding:14px 0 0">${monke(COLORS[ri(COLORS.length)])}</div><div class="stump"></div>
  <div class="card" style="margin-top:22px">
   <div class="sub"><button data-am="in" class="${mode==='in'?'on':''}">Log in</button><button data-am="up" class="${mode==='up'?'on':''}">Create account</button></div>
   <label class="lb" for="aEm" style="margin-top:0">Email</label><input type="email" id="aEm" autocomplete="email" inputmode="email">
   <label class="lb" for="aPw">Password ${mode==='up'?'(6+ characters)':''}</label><input type="password" id="aPw" autocomplete="${mode==='up'?'new-password':'current-password'}">
   <div class="msg ${ok?'ok':'no'}" id="aMsg">${esc(msg)}</div>
   <button class="btn" id="aGo" style="width:100%;margin-top:8px">${mode==='in'?'Log in':'Create account'}</button>
   ${mode==='in'?'<button class="ghost" id="aForgot" style="width:100%;margin-top:10px">Forgot password?</button>':''}
   <p style="font-size:13px;color:var(--mute);margin:12px 0 0">Other players only see your monke name, never your email.</p>
  </div><p class="fan">Unofficial fan-made game. Not affiliated with Gorilla Tag or Another Axiom.</p></div></div>`};
  const em=()=>$('aEm').value.trim(),pw=()=>$('aPw').value;
  const errMsg=e=>({'auth/invalid-email':'That email doesn\'t look right.','auth/missing-password':'Type a password.','auth/weak-password':'Password needs at least 6 characters.','auth/email-already-in-use':'That email already has an account. Log in instead.','auth/invalid-credential':'Wrong email or password.','auth/wrong-password':'Wrong email or password.','auth/user-not-found':'No account with that email.','auth/too-many-requests':'Too many tries. Wait a bit and try again.','auth/network-request-failed':'No internet connection.','auth/operation-not-allowed':'Email sign-up is switched off. The developer needs to turn on Email/Password in Firebase Authentication.','auth/configuration-not-found':'Accounts are not set up yet. The developer needs to click Get started in Firebase Authentication and turn on Email/Password.','auth/admin-restricted-operation':'New sign-ups are blocked in Firebase Authentication settings.','auth/unauthorized-domain':'This app is not on Firebase\'s allowed domains list (add localhost).','auth/api-key-not-valid.-please-pass-a-valid-api-key.':'The Firebase API key is wrong or restricted.','auth/invalid-api-key':'The Firebase API key is wrong or restricted.'}[e?.code]||'Something went wrong. Try again.')+(e?.code?' (Error: '+e.code+')':' ('+String(e?.message||e).slice(0,120)+')');
  draw();
  host.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.am){const E=em();mode=b.dataset.am;draw();$('aEm').value=E;return}
    if(b.id==='aGo'){const E=em(),P=pw();b.disabled=true;
      try{mode==='in'?await FB.signInWithEmailAndPassword(FB.auth,E,P):await FB.createUserWithEmailAndPassword(FB.auth,E,P)}
      catch(err){draw(errMsg(err));$('aEm').value=E}}
    if(b.id==='aForgot'){const E=em();if(!E)return draw('Type your email first, then tap Forgot password.');
      try{await FB.sendPasswordResetEmail(FB.auth,E);draw('Password reset email sent. Check your inbox.',true)}catch(err){draw(errMsg(err))}$('aEm').value=E}};
}
async function claimDev(){if(isDev||!devOpen)return;try{await db.doc('config/admins').set({uids:[me]});isDev=true;devOpen=false;adminUids=[me]}catch(e){devOpen=false}}
renderNow();
let failT=0;
const coll=(name,fn)=>db.collection(name).onSnapshot(s=>{const n={};for(const d of s.docs)n[d.id]=d.data();fn(n,s)},()=>{});
FB.onAuthStateChanged(FB.auth,async u=>{
  if(!u){if(booted)return location.reload();$('authHost').style.display='';showAuth();return}
  if(booted)return;booted=true;
  $('authHost').innerHTML='';$('authHost').style.display='none';
  me=u.uid;db=FB.fdb;myEmail=u.email||'';
  failT=setTimeout(()=>{if(!loaded.p){offline=true;render()}},12000);
  try{const a=await db.doc('config/admins').get();if(a.exists){adminUids=a.data().uids||[];isDev=adminUids.includes(me)}else devOpen=true}catch(e){}
  db.collection('players').onSnapshot(s=>{
    clearTimeout(failT);offline=false;const n={};
    for(const d of s.docs){const v=d.data();n[d.id]={...v,uid:d.id}}
    P=n;loaded.p=true;checkJoin(s.metadata?.fromCache);ensureDevBadge();pushPresence();claimGrants();settleAuctions();render();
  },()=>{clearTimeout(failT);offline=true;render()});
  coll('items',n=>{I=n;const c={};for(const v of Object.values(n))if(v&&v.owner)c[v.owner]=(c[v.owner]|0)+1;IC=c;loaded.i=true;render()});
  coll('trades',n=>{T=Object.entries(n).map(([id,v])=>({id,...v}));loaded.t=true;render()});
  coll('badges',n=>{B=n;loaded.b=true;ensureDevBadge();claimGrants();render()});
  coll('subs',n=>{S=n;render()});
  coll('kudos',n=>{K=n;const mine=n[me]?.to||{};for(const [u,c] of Object.entries(mine))kLocal[u]=Math.max(kLocal[u]|0,Math.min(1000,Number(c)||0));if(tab!=='monkes')render()});
  coll('bans',n=>{BN=n;render()});
  coll('kicks',n=>{KI=n;const k=kickOf(me);if(k&&inHang&&Number(KI[me].at||0)>=hangJoinedAt-1000)leaveHang('You were kicked from the Hangout'+(k.reason?': '+k.reason:''));render()});
  coll('grants',n=>{G=n;loaded.g=true;claimGrants()});
  coll('auctions',n=>{AU=n;const sc={};for(const a of Object.values(n))if(a&&a.status==='sold'&&a.seller)sc[a.seller]=(sc[a.seller]|0)+1;SOLD=sc;settleAuctions();render()});
  coll('spins',n=>{SP=n;
    if(seenSpins===null){seenSpins=new Set(Object.keys(n));loaded.sp=true;return render()}
    const fresh=Object.entries(n).filter(([id,s])=>!seenSpins.has(id)&&isDevBadge(s.by)&&Date.now()-Number(s.at||0)<30000).sort((a,b)=>a[1].at-b[1].at);
    for(const [id] of Object.entries(n))seenSpins.add(id);
    if(fresh.length&&!gameOn)animateSpin(fresh[fresh.length-1][1]);else render()});
  room=FB.makeRoom(()=>me);dict=null;tts=null;
  room.onPeers(ps=>{peers=(Array.isArray(ps)?ps:[]).map(p=>{const st=p?.presence??p;return st&&typeof st.uid==='string'?{uid:st.uid,hang:st.hang===true,talk:st.talk===true}:null}).filter(Boolean);
    if(me&&myP()&&!peers.some(p=>p.uid===me))peers.push({uid:me,hang:inHang,talk:talking});
    if(tab==='hang'||tab==='monkes'||tab==='dev'||tab==='mod'||(tab==='play'&&wheel.mode==='hang'))render();else{renderHeader();renderTabs()}});
  room.on('say',m=>{try{botHear(m)}catch(e){}onSay(m)});pushPresence();
  $('hOut').style.display='none';
  render();
});
setInterval(()=>{
  const now=Date.now();
  document.querySelectorAll('[data-end]').forEach(e=>{e.textContent=fmtLeft(+e.dataset.end-now)});
  const cd=$('cd');if(cd&&+cd.dataset.end<=now&&!gameOn&&!spinning)render();
  if(me&&BN[me]&&!isDev){const b=BN[me];if(b.until>0&&b.until<=now&&$('banHost').innerHTML)renderBan()}
},1000);
setInterval(()=>{settleAuctions();claimGrants()},5000);


}
