/* Sign-in and sign-up screens and the header account state. The rules live in backend/auth.service.js. */
let step=1;
function updateGuestBar(){const isMod=!!(me&&me.name);gLog.classList.toggle('hide',!!me);gDash.classList.toggle('hide',!isMod);gOut.classList.toggle('hide',!me);gB.classList.toggle('hide',!me);gB.textContent=me?(isMod?me.name:'Hi, '+me.first):'';
 G('mSign').classList.toggle('hide',!!me);G('mReg').classList.toggle('hide',!!me);G('mDash').classList.toggle('hide',!isMod);G('mOut').classList.toggle('hide',!me);G('hCreate').classList.toggle('hide',!!me)}
function enterMod(){G('mB').textContent=me.name;view('posts');show('mod')}
function resetLogin(){step=1;G('s1').classList.remove('hide');G('s2').classList.add('hide');G('lh').textContent='Sign in';G('lgo').textContent='Next';er.textContent='';pw.value='';pw.type='password';shw.textContent='Show'}
function toStep2(){step=2;G('s1').classList.add('hide');G('s2').classList.remove('hide');G('who').textContent=em.value.trim();G('lh').textContent='Enter your password';G('lgo').textContent='Sign in';er.textContent='';pw.focus()}
G('chg').onclick=resetLogin;
shw.onclick=()=>{const h=pw.type==='password';pw.type=h?'text':'password';shw.textContent=h?'Hide':'Show';shw.setAttribute('aria-label',h?'Hide password':'Show password')};
G('forgot').onclick=()=>toast('Password reset is not set up yet. Ask a moderator to help.');
const toLogin=()=>show('login'),toReg=()=>{G('rf').reset();rer.textContent='';show('register')};
gLog.onclick=G('mSign').onclick=G('toLog2').onclick=toLogin;G('mReg').onclick=G('toReg').onclick=G('hCreate').onclick=toReg;
G('back').onclick=G('back2').onclick=()=>show('guest');
gDash.onclick=G('mDash').onclick=()=>{view('posts');show('mod')};
document.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>{em.value=pw.value='';me=null;clearSession();updateGuestBar();show('guest');toast('You are signed out')});
G('lf').onsubmit=async e=>{e.preventDefault();const mail=em.value.trim().toLowerCase();
 if(step===1){if(!EMAIL_RE.test(mail)){er.textContent='Enter a valid email, for example you@email.com.';return}toStep2();return}
 if(!pw.value){er.textContent='Enter your password.';return}
 const r=await authenticate(mail,pw.value);
 if(!r){er.textContent='Email or password is incorrect. Check them and try again, or create an account if you are new.';return}
 er.textContent='';pw.value='';me=r.account;
 if(keep.checked)saveSession(mail,r.role);
 updateGuestBar();if(r.role==='mod')enterMod();else show('guest')};
G('tOpen').onclick=()=>G('tdlg').showModal();G('tX').onclick=()=>G('tdlg').close();G('tOk').onclick=()=>{rt.checked=true;G('tdlg').close()};
G('rf').onsubmit=async e=>{e.preventDefault();
 const r=await registerUser({first:r1.value,last:r2.value,mi:r3.value,email:r4.value,phone:r5.value,pw:r6.value,pw2:r7.value,agreed:rt.checked});
 if(r.error){rer.textContent=r.error;return}
 me=r.user;updateGuestBar();show('guest');toast('Account created. Welcome, '+r.user.first+'!')};
