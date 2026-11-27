document.addEventListener('DOMContentLoaded',()=>{
 const id=+App.param('id'),j=App.jobs().find(x=>x.id===id),box=document.getElementById('detail');
 if(!j){box.innerHTML='<div class="panel empty">This job is no longer available. <a href="jobs.html">Browse other jobs</a></div>';return}
 document.title=j.title+' – JobBridge';
 const u=App.user(),saved=App.saved().includes(id),applied=u&&App.apps().some(a=>a.jobId===id&&a.email===u.email);
 let form;
 if(!u)form=`<p class="meta">Log in as a job seeker to apply.</p><a class="btn" href="login.html">Log in to apply</a>`;
 else if(u.role!=='seeker')form='<p class="meta">Employer accounts cannot apply to jobs.</p>';
 else if(applied)form='<span class="tag g">You have applied for this job</span>';
 else form=`<form id="apply"><label for="n">Full name</label><input id="n" required value="${App.esc(u.name)}">
  <label for="e">Email</label><input id="e" type="email" required value="${App.esc(u.email)}">
  <label for="c">Cover letter</label><textarea id="c" required minlength="20" placeholder="Tell the employer why you are a good fit"></textarea>
  <label for="r">Resume (PDF or DOC)</label><input id="r" type="file" accept=".pdf,.doc,.docx" required>
  <button class="btn" style="width:100%;margin-top:14px">Submit application</button></form>`;
 box.innerHTML=`<div class="panel"><h1>${App.esc(j.title)}</h1><p class="meta">${App.esc(j.company)} · ${App.esc(j.location)} · Posted ${App.date(j.posted)}</p>
 <p style="margin-top:10px"><span class="tag">${App.esc(j.type)}</span><span class="tag g">${App.esc(j.category)}</span></p>
 <h3>About the role</h3><p>${App.esc(j.desc)}</p><h3>Requirements</h3><ul>${j.reqs.map(r=>`<li>${App.esc(r)}</li>`).join('')}</ul></div>
 <aside class="panel side"><p class="meta">Salary</p><h3 style="margin:0 0 12px">${App.esc(j.salary)}</h3>${form}
 <button class="btn alt" id="save" style="width:100%;margin-top:10px">${saved?'Remove from saved':'Save job'}</button></aside>`;
 document.getElementById('save').onclick=()=>{
  if(!u){location.href='login.html';return}
  let s=App.saved();s=s.includes(id)?s.filter(x=>x!==id):[...s,id];DB.set('saved_'+u.email,s);
  document.getElementById('save').textContent=s.includes(id)?'Remove from saved':'Save job';App.toast(s.includes(id)?'Job saved':'Removed from saved')};
 const ap=document.getElementById('apply');
 if(ap)ap.onsubmit=e=>{e.preventDefault();
  const a=App.apps();a.push({id:Date.now(),jobId:id,email:u.email,name:ap.n.value,contact:ap.e.value,letter:ap.c.value,resume:ap.r.files[0].name,status:'Pending',date:new Date().toISOString()});
  DB.set('apps',a);App.toast('Application submitted');setTimeout(()=>location.reload(),900)};
});
