const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('a'))toggle(false)});
const search=document.querySelector('#query');
if(search){
 const year=document.querySelector('#year'), papers=[...document.querySelectorAll('.paper')];
 function filter(){
  const terms=search.value.toLowerCase().trim().split(/\s+/);
  let n=0;
  for(const p of papers){
   p.hidden=!!((year.value&&year.value!==p.dataset.year)||!terms.every(t=>p.textContent.toLowerCase().includes(t)));
   if(!p.hidden)n++;
  }
  document.querySelector('#count').textContent=n?'Showing '+n+' of '+papers.length+' entries':'No matches. Try a different keyword or year.';
 }
 search.oninput=year.onchange=filter;
 document.querySelector('#reset').onclick=()=>{search.value=year.value='';filter();search.focus()};
 window.addEventListener('pageshow',filter);filter();
}
