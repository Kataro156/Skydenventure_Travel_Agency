/* Public page: offers, discounts, packages and vlog. */
const gcard=o=>`<article class="card" tabindex="0" aria-expanded="false" onclick="this.classList.toggle('open');this.setAttribute('aria-expanded',this.classList.contains('open'))" onkeydown="if(event.key==='Enter'){this.click()}">${art(o)}<div class="b"><h3>${esc(o.title)}</h3><div class="meta">${esc(o.place)} · ${o.days} days</div><p style="margin:.2rem 0">${esc(o.desc)}</p><div class="more"><b>About this trip</b><ul style="margin:.3rem 0;padding-left:1.1rem">${lines(o.more||'Message us for the full itinerary and inclusions.')}</ul><span class="meta">${esc(o.cat)} trip · ${o.days} days · ${peso(o.price)} per person</span></div><div class="row"><span class="hint2">Tap for details</span><span class="price">${peso(o.price)}</span></div><button class="btn sm" style="margin-top:.4rem" onclick="event.stopPropagation();inq(${o.id})">Inquire</button></div></article>`;
let dSel=0,vSel=0;
const dPanel=(c,i)=>`<div class="pic">${pic(c,'d'+c.id,PL[i%5])}</div><div class="big">${c.pct}% off</div><div class="float"><b>${esc(c.title)}</b><span>${c.code?'Promo code '+esc(c.code):'No code needed'}${c.until?' · Valid until '+fmtD(c.until):''}</span></div>`;
function renderDisc(){const a=D.discounts.filter(x=>x.pub);if(dSel>=a.length)dSel=0;
 if(!a.length){$('#dWrap').innerHTML=empty('No discounts right now. Check back soon.');return}
 $('#dWrap').innerHTML=`<div class="dimg" id="dImg">${dPanel(a[dSel],dSel)}</div><div class="dlist" role="tablist" aria-label="Discounts">${a.map((x,i)=>`<button class="dit${i===dSel?' on':''}" role="tab" aria-selected="${i===dSel}" onclick="selDisc(${i})">${x.badge?`<span class="bdg">${esc(x.badge)}</span>`:''}<b>${esc(x.title)}</b><span class="d">${esc(x.desc)}</span></button>`).join('')}</div>`}
function selDisc(i){const a=D.discounts.filter(x=>x.pub);dSel=i;$('#dImg').innerHTML=dPanel(a[i],i);document.querySelectorAll('.dit').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)})}
function renderPack(){const a=D.packages.filter(x=>x.pub);
 $('#trk').innerHTML=a.length?a.map((x,i)=>`<article class="pk"><div class="pimg">${pic(x,'p'+x.id,PL[i%5])}<h3>${esc(x.title)}</h3><button class="plus" aria-expanded="false" aria-label="Show details for ${esc(x.title)}" onclick="tp(this)">+</button></div><div class="pd"><p>${esc(x.desc)}</p><ul>${lines(x.incl)}</ul><div class="row"><span class="meta">${x.days} days</span><span class="price">${peso(x.price)}</span></div><button class="btn sm" onclick="inqX('packages',${x.id})">Inquire</button></div></article>`).join(''):empty('No packages right now. Check back soon.');prog()}
function tp(b){const o=b.closest('.pk').classList.toggle('open');b.setAttribute('aria-expanded',o)}
function prog(){const t=$('#trk'),m=t.scrollWidth-t.clientWidth;$('#progI').style.width=(m<=2?100:Math.max(14,(t.scrollLeft+t.clientWidth)/t.scrollWidth*100))+'%';$('#pPrev').disabled=t.scrollLeft<=4;$('#pNext').disabled=m<=2||t.scrollLeft>=m-4}
$('#trk').addEventListener('scroll',prog);addEventListener('resize',prog);
$('#pPrev').onclick=()=>$('#trk').scrollBy({left:-$('#trk').clientWidth*.8,behavior:RM()?'auto':'smooth'});
$('#pNext').onclick=()=>$('#trk').scrollBy({left:$('#trk').clientWidth*.8,behavior:RM()?'auto':'smooth'});
function embed(u){try{const x=new URL(u),h=x.hostname.replace('www.','');
 if(h==='youtu.be')return 'https://www.youtube.com/embed/'+x.pathname.slice(1);
 if(h.endsWith('youtube.com')){const id=x.searchParams.get('v')||(x.pathname.match(/\/(shorts|embed)\/([^/?]+)/)||[])[2];if(id)return 'https://www.youtube.com/embed/'+id}
 if(h.endsWith('facebook.com')||h==='fb.watch')return 'https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(u)+'&show_text=false'}catch(e){}return ''}
function vPane(x,i){const u=/^https?:\/\//i.test(x.video||'')?x.video:'',e=u?embed(u):'';
 const media=e?`<iframe src="${esc(e)}" title="${esc(x.title)}" loading="lazy" allowfullscreen></iframe>`:pic(x,'v'+x.id,PL[i%5]);
 return `<div class="vt"><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p>${x.date?`<span class="vd">${fmtD(x.date)}</span>`:''}${u?`<a class="vlink" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Watch the video</a>`:''}</div><div class="vm">${media}</div>`}
function renderVlog(f){const a=D.vlogs.filter(x=>x.pub).sort((p,q)=>(q.date||'').localeCompare(p.date||''));if(vSel>=a.length)vSel=0;
 if(!a.length){$('#vWrap').innerHTML='<div class="empty" style="color:#d9c6e2;grid-column:1/-1">No vlog posts yet. Check back soon.</div>';return}
 $('#vWrap').innerHTML=`<div class="vtabs" role="tablist" aria-label="Vlog posts">${a.map((x,i)=>`<button role="tab" class="${i===vSel?'on':''}" aria-selected="${i===vSel}" onclick="vSel=${i};renderVlog(1)">${esc(x.title)}</button>`).join('')}</div><div class="vpane">${vPane(a[vSel],vSel)}</div>`;
 if(f)$('#vWrap .vtabs .on')?.focus()}
function renderPublic(){const po=offers.filter(o=>o.pub);$('#gGrid').innerHTML=po.length?po.map(gcard).join(''):empty('No offers right now. Check back soon.');renderDisc();renderPack();renderVlog()}
