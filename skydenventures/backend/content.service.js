/* Content: offers, discounts, packages, vlog posts and hero slides.
   Loads from storage (or the sample data) and saves back after changes. */
let offers=ld('sky_offers',SEED_OFFERS);
const D={
 discounts:ld('sky_disc',SEED_DISCOUNTS),
 packages:ld('sky_pack',SEED_PACKAGES),
 vlogs:ld('sky_vlog',SEED_VLOGS)};
let slides=ld('sky_slides',null)||SEED_SLIDES.map(a=>({t:a[0],s:a[1],img:''}));
const saveO=()=>put('sky_offers',offers);
const saveS=()=>put('sky_slides',slides);
const nid=k=>Math.max(0,...D[k].map(x=>x.id))+1;
