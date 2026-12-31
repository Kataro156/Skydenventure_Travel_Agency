/* Start the app. */
renderSlides();tick();renderPublic();updateGuestBar();
const saved=restoreSession();
if(saved){me=saved.account;updateGuestBar();if(saved.role==='mod')enterMod()}
