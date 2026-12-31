/* Menu, scrolling and switching between screens. */
function closeMenu(){$('#menu').classList.add('hide');$('#hb').setAttribute('aria-expanded','false')}
$('#hb').onclick=e=>{e.stopPropagation();const o=$('#menu').classList.toggle('hide');$('#hb').setAttribute('aria-expanded',!o)};
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const goTo=id=>{closeMenu();G(id).scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'})};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>goTo(b.dataset.go));
$('#hExp').onclick=()=>goTo('offers');
function show(id){['login','register','guest','mod'].forEach(s=>G(s).classList.toggle('hide',s!==id));if(id==='login')resetLogin();scrollTo(0,0);closeMenu()}
