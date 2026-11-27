document.addEventListener('DOMContentLoaded',()=>{
 const u=App.user();if(!u){location.href='login.html';return}
 const box=document.getElementById('dash'),jobOf=id=>App.jobs().find(j=>j.id===id);
 const stag=s=>`<span class="tag ${s==='Shortlisted'?'g':s==='Rejected'?'r':'y'}">${s}</span>`;
 document.getElementById('hello').textContent=`Welcome, ${u.name}`;
 document.getElementById('role').textContent=u.role==='employer'?'Employer account':'Job seeker account';
 u.role==='employer'?employer():seeker();

 function seeker(){
  const mine=App.apps().filter(a=>a.email===u.email),sv=App.saved().map(jobOf).filter(Boolean);
  box.innerHTML=`<div class="panel"><h2>My applications</h2>${mine.length?`<div class="scroll"><table><tr><th>Job</th><th>Company</th><th>Applied</th><th>Status</th></tr>
  ${mine.map(a=>{const j=jobOf(a.jobId)||{title:'(removed)',company:'-'};return `<tr><td><a href="job.html?id=${a.jobId}">${App.esc(j.title)}</a></td><td>${App.esc(j.company)}</td><td>${App.date(a.date)}</td><td>${stag(a.status)}</td></tr>`}).join('')}</table></div>`:'<div class="empty">You have not applied to any jobs yet. <a href="jobs.html">Browse jobs</a></div>'}</div>
  <div class="panel"><h2>Saved jobs</h2>${sv.length?`<div class="grid">${sv.map(App.card).join('')}</div>`:'<div class="empty">No saved jobs. Use “Save job” on any listing to keep it here.</div>'}</div>`;
 }

 function employer(){
  const mine=App.jobs().filter(j=>j.employer===u.email),ids=mine.map(j=>j.id),got=App.apps().filter(a=>ids.includes(a.jobId));
  box.innerHTML=`<div class="panel"><h2>Post a new vacancy</h2><form id="post"><div class="two">
  <div><label>Job title</label><input name="title" required></div><div><label>Company</label><input name="company" required></div>
  <div><label>Location</label><input name="location" required></div><div><label>Salary</label><input name="salary" placeholder="e.g. ₹4–6 LPA" required></div>
  <div><label>Job type</label><select name="type">${TYPES.map(t=>`<option>${t}</option>`).join('')}</select></div>
  <div><label>Category</label><select name="category">${CATEGORIES.map(t=>`<option>${t}</option>`).join('')}</select></div></div>
  <label>Description</label><textarea name="desc" required></textarea><label>Requirements (one per line)</label><textarea name="reqs" required></textarea>
  <button class="btn" style="margin-top:14px">Publish vacancy</button></form></div>
  <div class="panel"><h2>My vacancies</h2>${mine.length?`<div class="scroll"><table><tr><th>Title</th><th>Location</th><th>Applicants</th><th></th></tr>
  ${mine.map(j=>`<tr><td><a href="job.html?id=${j.id}">${App.esc(j.title)}</a></td><td>${App.esc(j.location)}</td><td>${got.filter(a=>a.jobId===j.id).length}</td><td><button class="btn bad sm" data-del="${j.id}">Delete</button></td></tr>`).join('')}</table></div>`:'<div class="empty">You have not posted any vacancies yet.</div>'}</div>
  <div class="panel"><h2>Applications received</h2>${got.length?`<div class="scroll"><table><tr><th>Candidate</th><th>Job</th><th>Cover letter</th><th>Resume</th><th>Status</th></tr>
  ${got.map(a=>`<tr><td>${App.esc(a.name)}<br><span class="meta">${App.esc(a.contact)}</span></td><td>${App.esc(jobOf(a.jobId)?.title)}</td><td>${App.esc(a.letter)}</td><td>${App.esc(a.resume)}</td>
  <td><select data-st="${a.id}">${['Pending','Shortlisted','Rejected'].map(s=>`<option ${s===a.status?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</table></div>`:'<div class="empty">No applications yet. They will appear here when candidates apply.</div>'}</div>`;
  document.getElementById('post').onsubmit=e=>{e.preventDefault();const f=e.target,all=App.jobs();
   all.push({id:Date.now(),title:f.title.value,company:f.company.value,location:f.location.value,salary:f.salary.value,type:f.type.value,category:f.category.value,desc:f.desc.value,reqs:f.reqs.value.split('\n').map(s=>s.trim()).filter(Boolean),posted:new Date().toISOString().slice(0,10),employer:u.email});
   App.saveJobs(all);App.toast('Vacancy published');employer()};
  box.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('Delete this vacancy?')){App.saveJobs(App.jobs().filter(j=>j.id!==+b.dataset.del));employer()}});
  box.querySelectorAll('[data-st]').forEach(s=>s.onchange=()=>{const a=App.apps();a.find(x=>x.id===+s.dataset.st).status=s.value;DB.set('apps',a);App.toast('Status updated')});
 }
});
