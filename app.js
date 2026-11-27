const DB={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
const App={
 jobs(){let j=DB.get('jobs');if(!j){j=SEED_JOBS;DB.set('jobs',j)}return j},
 saveJobs(j){DB.set('jobs',j)},
 users:()=>DB.get('users',[]),
 apps:()=>DB.get('apps',[]),
 user:()=>DB.get('session',null),
 saved:()=>DB.get('saved_'+(App.user()?.email||'guest'),[]),
 param:k=>new URLSearchParams(location.search).get(k)||'',
 esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),
 date:d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}),
 toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)},
 logout(){localStorage.removeItem('session');location.href='index.html'},
 card(j){return `<article class="card"><h3><a href="job.html?id=${j.id}">${App.esc(j.title)}</a></h3>
 <div class="meta">${App.esc(j.company)} · ${App.esc(j.location)}</div>
 <div><span class="tag">${App.esc(j.type)}</span><span class="tag g">${App.esc(j.category)}</span></div>
 <div class="row"><strong>${App.esc(j.salary)}</strong><span class="meta">${App.date(j.posted)}</span></div></article>`},
 layout(){
  const u=App.user(),p=location.pathname.split('/').pop()||'index.html';
  const l=(h,t)=>`<a href="${h}" class="${p===h?'on':''}">${t}</a>`;
  document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap bar"><a class="logo" href="index.html">Job<span>Bridge</span></a>
  <button id="burger" aria-label="Menu">☰</button><nav id="nav">${l('index.html','Home')}${l('jobs.html','Browse jobs')}
  ${u?l('dashboard.html','Dashboard')+`<a href="#" id="out">Log out (${App.esc(u.name.split(' ')[0])})</a>`:l('login.html','Log in')+`<a class="btn sm" href="login.html?tab=register">Sign up</a>`}</nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><span>© 2026 JobBridge. Find work. Find talent.</span><span>Browse jobs · Post a vacancy · Track applications</span></div></footer><div id="toast" role="status"></div>`);
  document.getElementById('burger').onclick=()=>document.getElementById('nav').classList.toggle('open');
  const o=document.getElementById('out');if(o)o.onclick=e=>{e.preventDefault();App.logout()};
 }};
document.addEventListener('DOMContentLoaded',App.layout);
