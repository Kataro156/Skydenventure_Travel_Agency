/* Sample content. Replace it from the moderator dashboard. */
const SEED_OFFERS=[
{id:1,more:'Island hopping Tours A and C, hotel with breakfast, boat and lunch, airport transfers.\nBest months: November to May.',title:'El Nido Island Escape',place:'Palawan',cat:'Beach',days:4,price:15900,desc:'Island hopping, hidden lagoons and sunset dinners by the bay.',pub:1},
{id:2,more:'2 nights beachfront stay, sunset sailing, island transfers, free time for water sports.',title:'Boracay Sunset Weekend',place:'Aklan',cat:'Beach',days:3,price:9800,desc:'White sand, sailing at golden hour and a beachfront stay.',pub:1},
{id:3,more:'Local guide, homestay with meals, trek to viewpoints, van from Banaue town.',title:'Banaue Rice Terraces Trek',place:'Ifugao',cat:'Mountain',days:3,price:7500,desc:'Guided hikes through the terraces with a local homestay.',pub:1},
{id:4,more:'Surf lessons, island tour, Sugba Lagoon, 4 nights stay, breakfast daily.',title:'Siargao Surf and Chill',place:'Surigao del Norte',cat:'Adventure',days:5,price:18500,desc:'Surf lessons, Sugba Lagoon and island cruising.',pub:0}];
const SEED_DISCOUNTS=[
  {id:1,title:'Early bird: 15% off island trips',desc:'Book 30 days ahead and save on any beach package.',pct:15,code:'EARLY15',until:'2027-02-28',badge:'New',pub:1},
  {id:2,title:'Barkada promo: 20% off for groups',desc:'Travel in a group of five or more and save on the whole booking.',pct:20,code:'BARKADA5',until:'2027-03-31',badge:'',pub:1},
  {id:3,title:'Summer flash sale',desc:'Limited slots on selected summer departures.',pct:30,code:'SUMMER30',until:'2027-04-15',badge:'Coming soon',pub:1}];
const SEED_PACKAGES=[
  {id:1,title:'Palawan Explorer',desc:'Four days around El Nido with island hopping.',price:15900,days:4,incl:'Airport transfers\nHotel with daily breakfast\nIsland hopping Tours A and C\nBoat and lunch\nTour guide',pub:1},
  {id:2,title:'Boracay Beach Break',desc:'A short beachfront getaway with sunset sailing.',price:9800,days:3,incl:'2 nights beachfront stay\nSunset sailing\nIsland transfers\nFree time for water sports',pub:1},
  {id:3,title:'Cordillera Culture Trek',desc:'Terraces, viewpoints and a local homestay.',price:7500,days:3,incl:'Local guide\nHomestay with meals\nTrek to viewpoints\nVan from Banaue town',pub:1},
  {id:4,title:'Siargao Surf Week',desc:'Learn to surf and explore the island.',price:18500,days:5,incl:'Surf lessons\nIsland tour\nSugba Lagoon\n4 nights stay\nBreakfast daily',pub:1}];
const SEED_VLOGS=[
  {id:1,title:'Planning your El Nido trip',desc:'Our team walks through the best routes, what to pack and when to go.',video:'',date:'2026-12-20',pub:1},
  {id:2,title:'5 tips for first-time island hoppers',desc:'Simple things that make a boat trip safer and more fun.',video:'',date:'2026-12-12',pub:1},
  {id:3,title:'Banaue sunrise trek recap',desc:'A look back at our latest guided trek through the rice terraces.',video:'',date:'2026-12-03',pub:1}];
const SEED_SLIDES=[['Your next escape starts here','Hand-picked trips from our team. Find an offer you love and message us to book.'],['Island days, golden evenings','Beaches, lagoons and sunsets across the Philippines.'],['Climb above the clouds','Guided treks with local homestays.'],['Adventure, your way','Surf, dive and explore with people who know the way.'],['Book with people who care','Tell us where you want to go. We plan the rest.']];
