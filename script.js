const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const course=document.getElementById('course'),fee=document.getElementById('fee');
function updateFee(){fee.textContent=course.value==='Both Forex and Crypto Trading'?'₦20,000':'₦10,000';}
course.addEventListener('change',updateFee);
document.querySelectorAll('[data-course]').forEach(a=>a.addEventListener('click',()=>{course.value=a.dataset.course;updateFee();}));
document.getElementById('registration-form').addEventListener('submit',e=>{
 e.preventDefault();const f=new FormData(e.currentTarget);
 const message=['786 SIMAM GLOBAL TRADING ACADEMY — REGISTRATION ENQUIRY','',`Full name: ${f.get('name')}`,`Email: ${f.get('email')}`,`Phone / WhatsApp: ${f.get('phone')}`,`Country: ${f.get('country')}`,`Course: ${f.get('course')}`,`Registration fee: ${fee.textContent}`,`Additional message: ${f.get('message')||'None'}`].join('\\n');
 const result=document.getElementById('form-result');result.style.display='block';result.textContent='Your WhatsApp app is opening with your registration details. Please tap Send in WhatsApp to deliver your enquiry. Payment is not yet confirmed.';
 window.open('https://wa.me/2347082194854?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
});
if('serviceWorker' in navigator && location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));}
