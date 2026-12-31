/* Hero slider. */
let cur=0,tm=null,auto=!RM(),hov=false;
function renderSlides(){$('#slides').innerHTML=slides.map((x,i)=>`<div class="sl${i===cur?' on':''}" role="group" aria-label="Slide ${i+1} of ${slides.length}">${media(x,i)}</div>`).join('');$('#dots').innerHTML=slides.map((x,i)=>`<button class="d${i===cur?' on':''}" aria-label="Go to slide ${i+1}" onclick="go(${i})"></button>`).join('');$('#sT').textContent=slides[cur].t;$('#sP').textContent=slides[cur].s}
function tick(){clearInterval(tm);if(auto&&!hov)tm=setInterval(()=>go(cur+1),5500)}
function go(i){cur=(i+slides.length)%slides.length;renderSlides();tick()}
$('#slider').onmouseenter=()=>{hov=true;tick()};$('#slider').onmouseleave=()=>{hov=false;tick()};
$('#pz').onclick=()=>{auto=!auto;$('#pz').textContent=auto?'Pause':'Play';$('#pz').setAttribute('aria-label',auto?'Pause slideshow':'Play slideshow');tick()};
$('#pz').textContent=auto?'Pause':'Play';
