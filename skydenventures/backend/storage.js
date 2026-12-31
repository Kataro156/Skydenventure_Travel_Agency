/* Browser storage helpers. Everything is saved in localStorage for now.
   When a real server is added, this is the layer to replace. */
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){if(typeof onStorageError==='function')onStorageError();return false}};
