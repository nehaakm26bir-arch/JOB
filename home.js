document.addEventListener('DOMContentLoaded',()=>{
 const jobs=App.jobs().slice().sort((a,b)=>b.posted.localeCompare(a.posted));
 document.getElementById('latest').innerHTML=jobs.slice(0,6).map(App.card).join('');
 document.getElementById('cats').innerHTML=CATEGORIES.map(c=>{const n=jobs.filter(j=>j.category===c).length;return `<a class="cat" href="jobs.html?category=${encodeURIComponent(c)}">${c}<small>${n} open ${n===1?'role':'roles'}</small></a>`}).join('');
 document.getElementById('s-jobs').textContent=jobs.length;
 document.getElementById('s-co').textContent=new Set(jobs.map(j=>j.company)).size;
 document.getElementById('s-app').textContent=App.apps().length;
 document.getElementById('hform').onsubmit=e=>{e.preventDefault();location.href=`jobs.html?q=${encodeURIComponent(e.target.q.value)}&loc=${encodeURIComponent(e.target.loc.value)}`};
});
