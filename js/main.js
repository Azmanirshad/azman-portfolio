{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=v=>Math.max(0,Math.min(1,v));
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* double ticker content for seamless loops */
$$('.tk').forEach(t=>{t.innerHTML+=t.innerHTML});

/* departments: name, description, then any projects filed there */
const depts=[
  ['Tech','Software, web apps and AI builds in Python, JavaScript and Laravel.',[
    {name:'Build My PC',about:'Turns a budget into a full PC build where every part fits.',href:'projects/build-my-pc.html'}
  ]],
  ['Business','Ventures, freelance work and anything run like a small business.',[
    {name:'NexaOS',about:'A shop till and back office that keeps selling when the internet drops.',href:'projects/nexaos.html'}
  ]],
  ['Health','Tools and builds around fitness and wellbeing.'],
  ['Security','IT support, troubleshooting and security-minded work.'],
  ['Day-to-day life','Small tools built to sort out everyday problems.',[
    {name:'SecretSanta',about:'Runs a Secret Santa for friends anywhere, with no sign-up.',href:'projects/secret-santa.html'}
  ]],
  ['Education','Coursework, study projects and things built while learning.']
];
depts.sort((a,b)=>!!b[2]-!!a[2]); /* departments with projects first, otherwise in the order above */
const acc=$('#acc');
const first=Math.max(0,depts.findIndex(d=>d[2])); /* open on a department with a project */
const filed=ps=>ps?ps.map(p=>`<a class="pj" href="${p.href}"><span><b>${p.name}</b>${p.about}</span><i aria-hidden="true">↗</i></a>`).join(''):'<span class="empty"><i></i>No projects filed yet, first one incoming</span>';
acc.innerHTML=depts.map(([n,b,ps],i)=>{const k=String(i+1).padStart(2,'0');return `<div class="dp${i===first?' on':''}"><span class="bg" aria-hidden="true">${k}</span><button class="vl" type="button" aria-expanded="${i===first}"><small>${k}</small>${n}</button><span class="in"><small>Dept. ${k}</small><span class="h">${n}</span><span class="t">${b}</span>${filed(ps)}</span></div>`}).join('');
const dps=$$('.dp');
const pick=d=>dps.forEach(x=>{const on=x===d;x.classList.toggle('on',on);x.querySelector('.vl').setAttribute('aria-expanded',on)});
dps.forEach(d=>{d.addEventListener('click',()=>pick(d));d.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover) and (min-width:761px)').matches)pick(d)})});

/* story words */
const st=$('#story-text');
const split=(node,hl)=>{const out=[];node.childNodes.forEach(c=>{if(c.nodeType===3){c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){out.push(document.createTextNode(p));return}const s=document.createElement('span');s.className='w'+(hl?' hl':'');s.textContent=p;out.push(s)})}else{out.push(...split(c,true))}});return out};
const parts=split(st,false);st.textContent='';parts.forEach(p=>st.appendChild(p));
const words=$$('#story-text .w');

/* skills: pinned horizontal scroll on wide screens */
const sec=$('#skills'),view=$('#view'),track=$('#track'),bar=$('#bar');
let pinned=false,over=0;
const size=()=>{
  pinned=!still&&innerWidth>=900&&innerHeight>=560;
  document.documentElement.classList.toggle('pinned',pinned);
  track.style.transform='';
  over=Math.max(0,track.scrollWidth-view.clientWidth);
  sec.style.height=pinned?(innerHeight+over)+'px':'';
};
const step=()=>{const c=track.firstElementChild;return c.offsetWidth+14};
$('#next').addEventListener('click',()=>pinned?scrollBy({top:step(),behavior:'smooth'}):view.scrollBy({left:step(),behavior:'smooth'}));
$('#prev').addEventListener('click',()=>pinned?scrollBy({top:-step(),behavior:'smooth'}):view.scrollBy({left:-step(),behavior:'smooth'}));
view.addEventListener('scroll',()=>{if(!pinned)bar.style.width=(over?view.scrollLeft/over*100:0)+'%'},{passive:true});

/* footer letters */
const letters=$$('#giant span'),foot=$('footer');

/* nav highlight */
const navLinks=$$('#links a');
const secs=navLinks.map(a=>$(a.getAttribute('href')));

const tick=()=>{
  const h=innerHeight;
  const r=st.getBoundingClientRect();
  const p=clamp((h*.8-r.top)/(r.height+h*.25));
  const n=still?words.length:Math.round(p*words.length);
  words.forEach((w,i)=>w.classList.toggle('on',i<n));
  if(pinned){
    const s=sec.getBoundingClientRect();
    const q=clamp(-s.top/(sec.offsetHeight-h||1));
    track.style.transform=`translateX(${-q*over}px)`;
    bar.style.width=q*100+'%';
  }
  const f=foot.getBoundingClientRect();
  const fp=still?1:clamp((h-f.top)/f.height*1.15);
  letters.forEach((l,i)=>l.classList.toggle('f',i<Math.round(fp*letters.length)));
  let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<h*.45)cur=i});
  navLinks.forEach((a,i)=>a.classList.toggle('on',i===cur));
};
let raf=0;const onScroll=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;tick()})};
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{size();tick()});
document.fonts&&document.fonts.ready.then(()=>{size();tick()});
size();tick();

/* copy email */
$('#copy').addEventListener('click',async()=>{const t=$('#copy-t');try{await navigator.clipboard.writeText('azmanirshad5@gmail.com');t.textContent='Copied, speak soon'}catch(e){t.textContent='azmanirshad5@gmail.com'}setTimeout(()=>t.textContent='Copy my email',2200)});
}
