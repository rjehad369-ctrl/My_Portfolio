const $=i=>document.getElementById(i);
$('a').innerHTML=DATA.apps.map(p=>`<article><h3>${p.name}</h3><small>${p.meta}</small><p>${p.text}</p><div class="deck">${p.shots.map(s=>`<figure class="phone"><img src="img/${s}.webp" alt="${p.name} screen"></figure>`).join('')}</div><div class="ctl"><button data-d="-1" aria-label="Previous">‹</button><button data-d="1" aria-label="Next">›</button></div></article>`).join('');
document.querySelectorAll('#a article').forEach(a=>{
 const f=[...a.querySelectorAll('.phone')],n=f.length;let i=0,x=null,hold=false;
 const draw=()=>f.forEach((e,k)=>{let o=(k-i+n)%n;if(o>n/2)o-=n;const d=Math.abs(o);
  e.style.transform=`translateX(calc(-50% + ${o*42}%)) scale(${1-d*.14}) rotate(${o*3}deg)`;
  e.style.opacity=d>1?0:d?.45:1;e.style.zIndex=10-d;e.style.pointerEvents=d>1?'none':'auto';e.onclick=()=>go(o||1)});
 const go=s=>{i=(i+s+n)%n;draw()};
 a.querySelectorAll('button').forEach(b=>b.onclick=()=>go(+b.dataset.d));
 a.onmouseenter=()=>hold=true;a.onmouseleave=()=>hold=false;
 const k=a.querySelector('.deck');k.ontouchstart=e=>{x=e.touches[0].clientX;hold=true};
 k.ontouchend=e=>{const m=e.changedTouches[0].clientX-x;if(Math.abs(m)>40)go(m<0?1:-1);hold=false};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>hold||go(1),3500);
 draw()});
$('m').innerHTML=DATA.more.map(([t,d,s])=>`<div class="card"><em>${s}</em><h4>${t}</h4><p>${d}</p></div>`).join('');
$('c').innerHTML=DATA.certs.map(([t,i,u])=>`<div class="card">${i?`<a href="${u}" target="_blank" rel="noopener"><img loading="lazy" src="${i}" alt="${t}"></a>`:''}<h4>${t}</h4></div>`).join('');
$('t').innerHTML=DATA.tech.map(([g,l])=>`<h4>${g}</h4><div class="logos">${l.map(([k,n])=>`<div class="card"><img src="img/logo/${k}.svg" alt=""><span>${n}</span></div>`).join('')}</div>`).join('');
$('s').innerHTML=DATA.skills.map(x=>`<span>${x}</span>`).join('');
{const c=$('c'),m=$('more');let hold=false;
const move=d=>{const end=c.scrollWidth-c.clientWidth,w=c.firstElementChild.offsetWidth+16;
 c.scrollTo({left:d>0&&c.scrollLeft>=end-5?0:d<0&&c.scrollLeft<=5?end:c.scrollLeft+d*w,behavior:'smooth'})};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
m.onclick=()=>{const all=c.classList.toggle('all');m.textContent=all?'Show less':'Show all';m.setAttribute('aria-expanded',all);$('prev').hidden=$('next').hidden=all};
const s=$('certs');s.onmouseenter=s.ontouchstart=()=>hold=true;s.onmouseleave=()=>hold=false;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>hold||c.classList.contains('all')||move(1),3000);}
{const r=document.documentElement,b=$('theme'),icon=()=>b.textContent=r.dataset.theme==='dark'?'☀️':'🌙';icon();
b.onclick=()=>{r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';try{localStorage.theme=r.dataset.theme}catch(e){}icon()}}