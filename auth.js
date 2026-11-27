document.addEventListener('DOMContentLoaded',()=>{
 let mode=App.param('tab')==='register'?'register':'login';
 const tabs=document.querySelectorAll('.tabs button'),reg=document.getElementById('regonly'),f=document.getElementById('authform'),msg=document.getElementById('msg');
 function set(m){mode=m;tabs.forEach(b=>b.classList.toggle('on',b.dataset.m===m));reg.hidden=m!=='register';f.name.required=m==='register';
  document.getElementById('go').textContent=m==='register'?'Create account':'Log in';msg.textContent=''}
 tabs.forEach(b=>b.onclick=()=>set(b.dataset.m));set(mode);
 f.onsubmit=e=>{e.preventDefault();const email=f.email.value.trim().toLowerCase(),pw=btoa(f.password.value),users=App.users();
  if(mode==='register'){
   if(users.some(u=>u.email===email)){msg.textContent='An account with this email already exists. Log in instead.';return}
   const u={name:f.name.value.trim(),email,pw,role:f.role.value};users.push(u);DB.set('users',users);DB.set('session',{name:u.name,email,role:u.role});
  }else{
   const u=users.find(x=>x.email===email&&x.pw===pw);if(!u){msg.textContent='Email or password is incorrect.';return}
   DB.set('session',{name:u.name,email,role:u.role});
  }
  location.href='dashboard.html'};
});
