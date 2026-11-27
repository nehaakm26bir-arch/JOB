document.addEventListener('DOMContentLoaded',()=>{
 const f=document.getElementById('filters'),out=document.getElementById('results'),cnt=document.getElementById('count');
 f.category.innerHTML='<option value="">All categories</option>'+CATEGORIES.map(c=>`<option>${c}</option>`).join('');
 f.type.innerHTML='<option value="">All types</option>'+TYPES.map(c=>`<option>${c}</option>`).join('');
 ['q','loc','category','type'].forEach(k=>f[k].value=App.param(k));
 function render(){
  const q=f.q.value.trim().toLowerCase(),loc=f.loc.value.trim().toLowerCase();
  let r=App.jobs().filter(j=>(!q||(j.title+j.company+j.desc).toLowerCase().includes(q))&&(!loc||j.location.toLowerCase().includes(loc))&&(!f.category.value||j.category===f.category.value)&&(!f.type.value||j.type===f.type.value));
  r.sort((a,b)=>f.sort.value==='az'?a.title.localeCompare(b.title):b.posted.localeCompare(a.posted));
  cnt.textContent=`${r.length} ${r.length===1?'job':'jobs'} found`;
  out.innerHTML=r.length?r.map(App.card).join(''):'<div class="empty">No jobs match these filters. Try a broader search or clear the filters.</div>';
 }
 f.addEventListener('input',render);
 document.getElementById('clear').onclick=()=>{f.reset();render()};
 render();
});
