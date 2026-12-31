/* Inquiry form. */
let iqO=null;
function openInq(o,sub){iqO=o;G('iq').reset();if(me&&me.first){i1.value=me.first;i2.value=me.last;i3.value=me.mi||'';i4.value=me.email;i5.value=me.phone}G('iq').classList.remove('hide');G('iqOk').classList.add('hide');G('iqT').textContent=sub;G('dlg').showModal()}
const inq=id=>{const o=offers.find(x=>x.id===id);openInq(o,o.title+' · '+o.place)};
const inqX=(k,id)=>{const o=D[k].find(x=>x.id===id);openInq(o,o.title)};
G('iqX').onclick=G('iqC').onclick=()=>G('dlg').close();
G('iq').onsubmit=e=>{e.preventDefault();const mi=i3.value.trim()?' '+i3.value.trim().toUpperCase()+'.':'';G('iq').classList.add('hide');G('iqOk').classList.remove('hide');G('iqM').textContent='Thanks, '+i1.value.trim()+mi+' '+i2.value.trim()+'. We will contact you at '+i4.value.trim()+' about '+iqO.title+'.'};
