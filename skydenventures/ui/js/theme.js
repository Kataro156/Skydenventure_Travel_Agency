/* Light and dark theme with a fade. */
const SUN='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',MOON='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/></svg>';
const mq=matchMedia('(prefers-color-scheme: dark)'),root=document.documentElement;
try{const t=localStorage.getItem('sky_theme');if(t)root.dataset.theme=t}catch(e){}
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
function paintTheme(){const d=isDark();$('#thm').innerHTML=d?SUN:MOON;$('#thm').setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
let thmT;$('#thm').onclick=()=>{const t=isDark()?'light':'dark';if(!RM()){root.classList.add('theming');clearTimeout(thmT);thmT=setTimeout(()=>root.classList.remove('theming'),700)}root.dataset.theme=t;try{localStorage.setItem('sky_theme',t)}catch(e){}paintTheme()};paintTheme();
