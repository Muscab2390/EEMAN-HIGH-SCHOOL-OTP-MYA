'use strict';
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('navigation');
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
const form=document.getElementById('enquiry-form');
form.addEventListener('submit',e=>{e.preventDefault();const level=document.getElementById('level').value;const permitted=['O-Level','A-Level Sciences','A-Level Arts'];if(!permitted.includes(level))return;const message=`Hello Eeman High School, I would like to enquire about ${level} admission requirements and availability. Thank you.`;window.location.href='https://wa.me/256702819113?text='+encodeURIComponent(message);});
