/* Accounts, passwords and sign-in sessions.
   Runs in the browser for now. Replace with a real server (for example Supabase Auth) before going live. */
const EMAIL_RE=/^\S+@\S+\.\S+$/,PHONE_RE=/^[0-9+\s\-()]{7,16}$/;
let users=ld('sky_users',[]),mods=ld('sky_mods',[]);
let me=null; // the account that is signed in right now
const hashPw=async p=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('sky|'+p));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return 'x'+btoa(unescape(encodeURIComponent(p)))}};
(async()=>{if(!mods.length){mods=[{name:'Head Moderator',email:'mod@skydenventures.com',pw:await hashPw('Sky2026!'),by:'System'}];put('sky_mods',mods)}})();
const emailTaken=m=>users.some(u=>u.email===m)||mods.some(u=>u.email===m);
/* Returns {role:'mod'|'user',account} or null when the email and password do not match. */
async function authenticate(email,password){const h=await hashPw(password),m=mods.find(x=>x.email===email&&x.pw===h);if(m)return {role:'mod',account:m};const u=users.find(x=>x.email===email&&x.pw===h);return u?{role:'user',account:u}:null}
/* Returns {user} or {error}. */
async function registerUser(f){const first=f.first.trim(),last=f.last.trim(),email=f.email.trim().toLowerCase(),phone=f.phone.trim();
 const error=!first||!last?'Enter your first and last name.':!EMAIL_RE.test(email)?'Enter a valid email, for example you@email.com.':!PHONE_RE.test(phone)?'Enter a valid mobile number, for example 0917 123 4567.':f.pw.length<8?'Use a password with at least 8 characters.':f.pw!==f.pw2?'The passwords do not match. Type the same password in both fields.':!f.agreed?'Agree to the Terms of Agreement to create your account.':emailTaken(email)?'An account with this email already exists. Sign in instead.':'';
 if(error)return {error};
 const user={first,last,mi:(f.mi||'').trim().toUpperCase(),email,phone,pw:await hashPw(f.pw)};users.push(user);put('sky_users',users);return {user}}
/* Returns {moderator} or {error}. */
async function addModerator(f,addedBy){const name=f.name.trim(),email=f.email.trim().toLowerCase();
 const error=!name?'Enter the moderator\'s full name.':!EMAIL_RE.test(email)?'Enter a valid email address.':f.pw.length<8?'Use a temporary password with at least 8 characters.':f.pw!==f.pw2?'The passwords do not match.':emailTaken(email)?'An account with this email already exists.':'';
 if(error)return {error};
 const moderator={name,email,pw:await hashPw(f.pw),by:addedBy};mods.push(moderator);put('sky_mods',mods);return {moderator}}
function removeModerator(i){const x=mods.splice(i,1)[0];put('sky_mods',mods);return x}
/* "Stay signed in" */
const saveSession=(email,role)=>{try{localStorage.setItem('sky_session',JSON.stringify({email,role}))}catch(e){}};
const clearSession=()=>{try{localStorage.removeItem('sky_session')}catch(e){}};
function restoreSession(){try{const q=JSON.parse(localStorage.getItem('sky_session')||'null');if(!q)return null;const a=(q.role==='mod'?mods:users).find(x=>x.email===q.email);return a?{role:q.role,account:a}:null}catch(e){return null}}
