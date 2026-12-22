"use strict";
const menu=document.getElementById('menu'),nav=document.getElementById('navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const service=document.getElementById('service'),form=document.getElementById('enquiry');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const v=a.dataset.service;if(Array.from(service.options).some(o=>o.value===v))service.value=v;}));
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const field=id=>document.getElementById(id).value.trim();const body=['CyberSkills — Project enquiry','Name: '+field('name'),'Email: '+field('email'),'Service: '+field('service'),'Project details:',field('message')].join('\n');const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='cyberskills-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.getElementById('status').textContent='Enquiry file prepared on your device. Nothing has been sent.';});
form.querySelector('button[type=submit]').disabled=false;
