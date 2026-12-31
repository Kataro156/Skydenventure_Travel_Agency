/* Moderator dashboard. */
const VIEWS={posts:'posts',edit:'edit',slides:'slides',accts:'accts',discounts:'cms',packages:'cms',vlogs:'cms'};
function view(v){const p=VIEWS[v];['posts','edit','slides','accts','cms'].forEach(x=>G('v-'+x).classList.toggle('hide',x!==p));document.querySelectorAll('.side button[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
 if(p==='cms')renderCms(v);if(v==='slides')slideEd();if(v==='accts')renderAccts();if(v==='posts')renderOffersAdmin()}
document.querySelectorAll('.side button[data-v]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.v)));
G('viewSite').onclick=()=>{updateGuestBar();show('guest')};
function renderOffersAdmin(){const pub=offers.filter(o=>o.pub);G('s1n').textContent=offers.length;G('s2n').textContent=pub.length;G('s3n').textContent=offers.length-pub.length;
 G('mList').innerHTML=offers.length?offers.map(o=>`<div class="item">${art(o)}<div class="t"><b>${esc(o.title)}</b><span>${esc(o.place)} · ${o.days} days · ${peso(o.price)}</span></div><span class="pill ${o.pub?'live':'dr'}">${o.pub?'Published':'Draft'}</span><button class="btn sm alt" onclick="tg(${o.id})">${o.pub?'Unpublish':'Publish'}</button><button class="btn sm alt" onclick="ed(${o.id})">Edit</button><button class="btn sm alt" onclick="del(${o.id})">Delete</button></div>`).join(''):empty('No offers yet. Choose New offer to add one.')}
const refresh=()=>{renderPublic();renderOffersAdmin()};
const tg=id=>{const o=offers.find(x=>x.id===id);o.pub=o.pub?0:1;saveO();refresh();toast(o.pub?'Published':'Unpublished')};
const del=id=>{if(!confirm('Delete this offer? This cannot be undone.'))return;offers=offers.filter(x=>x.id!==id);saveO();refresh();toast('Deleted')};
let editId=null,curImg='';
function setImg(u){curImg=u;pv.src=u;pv.classList.toggle('hide',!u);f8.value=''}
const ed=id=>{editId=id;const o=offers.find(x=>x.id===id);G('fT').textContent='Edit offer';f1.value=o.title;f2.value=o.place;f4.value=o.cat;f3.value=o.days;f5.value=o.price;f6.value=o.desc;f7.value=o.pub;f9.value=o.more||'';setImg(o.img||'');view('edit')};
G('newBtn').addEventListener('click',()=>{editId=null;G('fT').textContent='New offer';G('v-edit').reset();setImg('')});
G('cancel').onclick=()=>view('posts');
G('v-edit').onsubmit=e=>{e.preventDefault();const d={title:f1.value,place:f2.value,cat:f4.value,days:+f3.value,price:+f5.value,desc:f6.value,pub:+f7.value,more:f9.value,img:curImg};
 if(editId)Object.assign(offers.find(x=>x.id===editId),d);else offers.unshift({id:Math.max(0,...offers.map(o=>o.id))+1,...d});saveO();refresh();view('posts');toast('Saved')};
f8.onchange=e=>readImg(e.target.files[0],900,setImg);G('rmImg').onclick=()=>setImg('');
/* generic content manager: discounts, packages, vlog */
const CT={
 discounts:{key:'sky_disc',one:'discount',many:'Discounts',hint:'Promos shown in the Discounts section of the public page.',meta:x=>x.pct+'% off'+(x.until?' · until '+fmtD(x.until):''),f:[['title','Title','text',1],['desc','Short description','textarea',1],['pct','Discount (%)','number',1],['code','Promo code (optional)','text'],['until','Valid until','date'],['badge','Badge','select',0,['','New','Limited','Coming soon']]]},
 packages:{key:'sky_pack',one:'package',many:'Packages',hint:'Bundles shown in the Packages carousel.',meta:x=>peso(x.price)+' · '+x.days+' days',f:[['title','Package name','text',1],['desc','Short description','textarea',1],['price','Price (₱)','number',1],['days','Duration (days)','number',1],['incl','What is included (one per line)','textarea']]},
 vlogs:{key:'sky_vlog',one:'vlog post',many:'Vlog',hint:'Posts shown in the Vlog section. Add a YouTube or Facebook video link, or upload a cover picture.',meta:x=>(x.date?fmtD(x.date):'No date')+(x.video?' · has video':''),f:[['title','Title','text',1],['desc','Caption','textarea',1],['video','Video link (YouTube or Facebook, optional)','url'],['date','Date','date']]}};
let ck='discounts',editC=null,cImg='';
function renderCms(k){if(k)ck=k;const T=CT[ck],a=D[ck];G('cH').textContent=T.many;G('cP').textContent=T.hint;G('cAdd').textContent='Add '+T.one;
 G('cList').innerHTML=a.length?a.map((x,i)=>`<div class="item"><div class="art">${pic(x,'c'+ck+x.id,PL[i%5])}</div><div class="t"><b>${esc(x.title)}</b><span>${esc(T.meta(x))}</span></div><span class="pill ${x.pub?'live':'dr'}">${x.pub?'Published':'Draft'}</span><button class="btn sm alt" onclick="togC(${x.id})">${x.pub?'Unpublish':'Publish'}</button><button class="btn sm alt" onclick="openC(${x.id})">Edit</button><button class="btn sm alt" onclick="delC(${x.id})">Delete</button></div>`).join(''):empty('Nothing here yet. Choose Add '+T.one+' to create one.')}
function setCImg(u){cImg=u;G('c_pv').src=u;G('c_pv').classList.toggle('hide',!u);G('c_file').value=''}
function openC(id){editC=id||null;const T=CT[ck],x=id?D[ck].find(v=>v.id===id):{};G('cT').textContent=(id?'Edit ':'Add ')+T.one;G('cer').textContent='';
 G('cFields').innerHTML=T.f.map(([k,l,t,req,opts])=>{const v=x[k]??'',i='c_'+k;return `<label for="${i}">${l}</label>`+(t==='textarea'?`<textarea id="${i}" rows="3"${req?' required':''}>${esc(v)}</textarea>`:t==='select'?`<select id="${i}">${opts.map(o=>`<option value="${esc(o)}"${o===v?' selected':''}>${o||'None'}</option>`).join('')}</select>`:`<input id="${i}" type="${t}" value="${esc(v)}"${req?' required':''}${t==='number'?' min="0"':''}>`)}).join('');
 setCImg(x.img||'');G('c_pub').value=id?x.pub:1;G('cdlg').showModal()}
G('cAdd').onclick=()=>openC();G('cX').onclick=()=>G('cdlg').close();
G('c_file').onchange=e=>readImg(e.target.files[0],900,setCImg);G('c_rm').onclick=()=>setCImg('');
G('cf').onsubmit=e=>{e.preventDefault();const T=CT[ck],d={};
 for(const [k,l,t,req] of T.f){const v=G('c_'+k).value.trim();if(req&&!v){G('cer').textContent='Fill in: '+l+'.';return}d[k]=t==='number'?+v:v}
 if(d.video&&!/^https?:\/\//i.test(d.video)){G('cer').textContent='The video link must start with http:// or https://.';return}
 if(ck==='discounts'&&(d.pct<1||d.pct>100)){G('cer').textContent='Enter a discount between 1 and 100.';return}
 if(ck==='vlogs'&&!d.date)d.date=new Date().toISOString().slice(0,10);
 d.pub=+G('c_pub').value;d.img=cImg;
 if(editC)Object.assign(D[ck].find(v=>v.id===editC),d);else D[ck].unshift({id:nid(ck),...d});
 put(T.key,D[ck]);renderCms();renderPublic();G('cdlg').close();toast('Saved')};
const togC=id=>{const x=D[ck].find(v=>v.id===id);x.pub=x.pub?0:1;put(CT[ck].key,D[ck]);renderCms();renderPublic();toast(x.pub?'Published':'Unpublished')};
const delC=id=>{if(!confirm('Delete this '+CT[ck].one+'? This cannot be undone.'))return;D[ck]=D[ck].filter(v=>v.id!==id);put(CT[ck].key,D[ck]);renderCms();renderPublic();toast('Deleted')};
/* hero slide editor */
function slideEd(){G('slList').innerHTML=slides.map((x,i)=>`<div class="item"><div class="art" style="width:150px;height:84px">${media(x,i)}</div><div class="t"><label for="st${i}" style="margin:0">Slide ${i+1} title</label><input id="st${i}" value="${esc(x.t)}" oninput="slides[${i}].t=this.value;saveS();renderSlides()"><label for="ss${i}" style="margin:.5rem 0 0">Caption</label><input id="ss${i}" value="${esc(x.s)}" oninput="slides[${i}].s=this.value;saveS();renderSlides()"><div style="margin-top:.6rem;display:flex;gap:.5rem;flex-wrap:wrap"><label class="btn sm alt fbtn" style="margin:0">Change picture<input type="file" accept="image/*" onchange="upS(${i},this)"></label><button type="button" class="btn sm alt" onclick="slides[${i}].img='';saveS();slideEd();renderSlides();toast('Default picture restored')">Use default</button></div></div></div>`).join('')}
function upS(i,el){readImg(el.files[0],1600,u=>{slides[i].img=u;saveS();slideEd();renderSlides();toast('Slide picture updated')})}
/* accounts */
function renderAccts(){G('mAcc').innerHTML=mods.map((x,i)=>`<div class="item"><div class="t"><b>${esc(x.name)} ${x.email===me.email?'<span class="pill live">You</span>':''}</b><span>${esc(x.email)} · added by ${esc(x.by)}</span></div>${x.email!==me.email&&mods.length>1?`<button class="btn sm alt" onclick="rmMod(${i})">Remove</button>`:''}</div>`).join('');
 G('uAcc').innerHTML=users.length?users.map(u=>`<div class="item"><div class="t"><b>${esc(u.first)} ${u.mi?esc(u.mi)+'. ':''}${esc(u.last)}</b><span>${esc(u.email)} · ${esc(u.phone)}</span></div></div>`).join(''):empty('No registered users yet.')}
function rmMod(i){const x=mods[i];if(!confirm('Remove moderator '+x.name+'?'))return;removeModerator(i);renderAccts();toast('Removed '+x.name)}
G('mf').onsubmit=async e=>{e.preventDefault();const r=await addModerator({name:m1.value,email:m2.value,pw:m3.value,pw2:m4.value},me.name);
 if(r.error){mer.textContent=r.error;return}
 G('mf').reset();mer.textContent='';renderAccts();toast('Moderator added')};
