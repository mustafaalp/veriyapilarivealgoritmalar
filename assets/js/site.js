'use strict';
const $=id=>document.getElementById(id);
try { document.body.classList.toggle('dark',localStorage.getItem('study-theme')==='dark'); } catch(e) {}
if($('theme')) $('theme').onclick=()=>{document.body.classList.toggle('dark');try{localStorage.setItem('study-theme',document.body.classList.contains('dark')?'dark':'light')}catch(e){}};
if($('nav')) document.querySelectorAll('main section[id]').forEach(s=>{const h=s.querySelector('h2');if(h){const a=document.createElement('a');a.href='#'+s.id;a.textContent=h.textContent;$('nav').append(a)}});
