/* WebNextOnline live project gallery - integrated into existing #portfolio page */
(function(){
"use strict";
const PROJECTS=[
 {
  "url": "https://addastravels.com/",
  "category": "Umrah & Travel",
  "name": "Addas Travels",
  "domain": "addastravels.com",
  "description": "Umrah travel website with package options, pilgrimage guidance, and hotel information for Makkah and Madinah."
 },
 {
  "url": "https://manimotorsandrentalcarsdubai.com/",
  "category": "Chauffeur & Tourism",
  "name": "MANI First Class Chauffeur",
  "domain": "manimotorsandrentalcarsdubai.com",
  "description": "Dubai chauffeur and car rental website with a vehicle gallery, chauffeur services, and booking enquiries."
 },
 {
  "url": "https://libaasbysh.com/",
  "category": "E-commerce Store",
  "name": "Libaas By Sh",
  "domain": "libaasbysh.com",
  "description": "Premium abaya storefront with signature shades, shop and studio pages, and a mobile-first shopping experience."
 },
 {
  "url": "https://trtpackaging.com/",
  "category": "Packaging Industry",
  "name": "TRT Packaging Industries",
  "domain": "trtpackaging.com",
  "description": "Rawalpindi and Islamabad packaging and print catalogue featuring product categories such as brochures, letterheads and business cards."
 },
 {
  "url": "https://seychelleservices.com/",
  "category": "Cab Service",
  "name": "Seychell Services",
  "domain": "seychelleservices.com",
  "description": "Mahé transport site for Seychelles airport pickups, private transfers and island sightseeing tours."
 },
 {
  "url": "https://falakchauffeurtourismservices.com/",
  "category": "Chauffeur & Tourism",
  "name": "Falak Chauffeur & Tourism Services",
  "domain": "falakchauffeurtourismservices.com",
  "description": "Dubai chauffeur website showcasing luxury vehicles, airport transfers, and chauffeur services."
 },
 {
  "url": "https://applehub.ae/",
  "category": "E - Commerce Store",
  "name": "Apple Store",
  "domain": "applehub.ae",
  "description": "UAE online storefront for Apple devices and accessories, with dedicated categories for iPhone, iPad, Watch, Mac and AirPods."
 },
 {
  "url": "https://teix-ia.fr/",
  "category": "Ai",
  "name": "Teix IA",
  "domain": "teix-ia.fr",
  "description": "French AI consultancy website explaining its services for industrial businesses and offering an initial assessment."
 },
 {
  "url": "https://studioroyalart.com/",
  "category": "Royal Art Studio",
  "name": "Studio Royal Art",
  "domain": "studioroyalart.com",
  "description": "Lahore art studio website showcasing classical ornament, sculpture, collections and selected commissions."
 },
 {
  "url": "https://puresteelincusa.com/",
  "category": "Gym",
  "name": "Pure Steel Incusa",
  "domain": "puresteelincusa.com",
  "description": "Online fitness equipment store showcasing products such as ab rollers, plyo boxes and gym accessories."
 },
 {
  "url": "https://medalignbilling.com/",
  "category": "Medical Billing",
  "name": "Medalign Billing",
  "domain": "medalignbilling.com",
  "description": "Medical billing project. The original site did not load during the review, so its current services could not be confirmed.",
  "status": "Not verified"
 },
 {
  "url": "https://canadaskids.com/",
  "category": "Social Marketing",
  "name": "Canadas Kids",
  "domain": "canadaskids.com",
  "description": "Community and charity website with a schedule, featured causes, media and sponsor information."
 },
 {
  "url": "https://ogarments.com/",
  "category": "Website",
  "name": "Ogarments",
  "domain": "ogarments.com",
  "description": "Fashion discovery website organising curated clothing picks by audience, product type and occasion."
 },
 {
  "url": "https://therightbrothers.ca/",
  "category": "Construction",
  "name": "The Right Brothers",
  "domain": "therightbrothers.ca",
  "description": "Construction company site showcasing renovations, new homes and larger development projects."
 },
 {
  "url": "https://levelelementsllc.com/",
  "category": "Home Renovation",
  "name": "Level Elements",
  "domain": "levelelementsllc.com",
  "description": "Renovation company website presenting its services, completed projects and ways to request a consultation."
 },
 {
  "url": "https://seestem.eu/en",
  "category": "Business Consultant",
  "name": "Seestem Operators",
  "domain": "seestem.eu",
  "description": "Business advisory website introducing support for owners and explaining who the service is for and how it works."
 },
 {
  "url": "https://essexskin.com/",
  "category": "Skin Care",
  "name": "Essex Skin",
  "domain": "essexskin.com",
  "description": "Skin and wellness clinic site with information on injectables, dermatology and wellness programmes."
 },
 {
  "url": "https://ten66.com.au/",
  "category": "Gate Automation",
  "name": "Ten66",
  "domain": "ten66.com.au",
  "description": "Mornington Peninsula manufacturer website showcasing architectural aluminium gates, fencing and a preview of design options."
 },
 {
  "url": "https://divineenergysolar.co/",
  "category": "Solar Pannel",
  "name": "Divine Energy",
  "domain": "divineenergysolar.co",
  "description": "Dallas–Fort Worth solar company website covering residential and commercial installation, battery storage and EV charging."
 },
 {
  "url": "https://soundchiropractic.co/",
  "category": "Healthcare",
  "name": "Sound Chiropractic",
  "domain": "soundchiropractic.co",
  "description": "Vienna, Virginia chiropractic practice site explaining care options, common concerns and what new patients can expect."
 },
 {
  "url": "https://quran.com/",
  "category": "Quran Ayats and Surats",
  "name": "Quran",
  "domain": "quran.com",
  "description": "Quran reading platform with translations, audio, study resources and guided learning plans."
 },
 {
  "url": "https://dermaorchid.com/",
  "category": "Cosmetics",
  "name": "Derma Orchid",
  "domain": "dermaorchid.com",
  "description": "Pakistan-based ladies-only aesthetics clinic site offering treatment information, academy details and appointment enquiries."
 },
 {
  "url": "https://theglasssurgeon.com/",
  "category": "Car Glass Repairing",
  "name": "The Glass Surgeon",
  "domain": "theglasssurgeon.com",
  "description": "Mobile auto-glass service website covering repair and replacement options with a route to request service."
 },
 {
  "url": "https://the-skin-doctor.com.au/",
  "category": "Skin Care and Skin Medicine",
  "name": "Skin Care & Skin Medicine",
  "domain": "the-skin-doctor.com.au",
  "description": "Melbourne clinic website separating aesthetic and wellness services from skin cancer and skin medicine information."
 },
 {
  "url": "https://nlitenlogic.com/",
  "category": "Ai",
  "name": "Nlitenlogic",
  "domain": "nlitenlogic.com",
  "description": "Technology business site describing its products, consulting services and the industries it serves."
 },
 {
  "url": "https://hawthorneproperty.co.uk/",
  "category": "Real State Property",
  "name": "Hawthorne Property",
  "domain": "hawthorneproperty.co.uk",
  "description": "London property and construction website outlining project services and introducing the company’s approach."
 },
 {
  "url": "https://dcicon.ca/",
  "category": "Construction",
  "name": "Dcicon",
  "domain": "dcicon.ca",
  "description": "Denhall Constructors website covering company information, safety, careers and tender enquiries."
 },
 {
  "url": "https://healmooremedical.com/",
  "category": "Medical",
  "name": "Heal Moor Medical",
  "domain": "healmooremedical.com",
  "description": "Mobile wound care website explaining at-home services, clinical procedures and referral information."
 },
 {
  "url": "https://www.vent-tech.co.uk/",
  "category": "Industry Environmental Control",
  "name": "Ven Tech",
  "domain": "vent-tech.co.uk",
  "description": "Industrial ventilation website covering local exhaust systems, consulting, design and installation services."
 },
 {
  "url": "https://thewaterheaterguyz.com/",
  "category": "Plumbering Service",
  "name": "The Water Heater Guyz",
  "domain": "thewaterheaterguyz.com",
  "description": "Sacramento County plumbing website focused on water-heater installation, repairs and service enquiries."
 },
 {
  "url": "https://thelocaldoctor.com.au/",
  "category": "Medical",
  "name": "The local Doctor",
  "domain": "thelocaldoctor.com.au",
  "description": "General practice website covering the Ivanhoe and Diamond Creek clinics, with patient information and booking options."
 },
 {
  "url": "https://ratcityrescue.com/",
  "category": "Pets Clinic",
  "name": "Rat City Rescue",
  "domain": "ratcityrescue.com",
  "description": "Cat rescue website sharing adoption information, care guidance and ways to support the organisation."
 },
 {
  "url": "https://cinematicavsolutions.com/",
  "category": "Cinema Solution",
  "name": "Cinematicav Solutions",
  "domain": "cinematicavsolutions.com",
  "description": "Home technology website covering home theatres, multi-room audio, security, networking and home automation."
 },
 {
  "url": "https://bayarealeddancefloors.com/",
  "category": "Media Related",
  "name": "Baya Real Eddance Floors",
  "domain": "bayarealeddancefloors.com",
  "description": "Bay Area event rental website showcasing illuminated dance floors, service areas, gallery examples and quote requests."
 },
 {
  "url": "https://theinnerbloom.io/",
  "category": "Business Website",
  "name": "The Inner Bloom",
  "domain": "theinnerbloom.io",
  "description": "Innerbloom website with distinct paths for creator income products and website services for local businesses."
 },
 {
  "url": "https://colespestcontrol.com/",
  "category": "Insets Killer",
  "name": "Coles Pest Control",
  "domain": "colespestcontrol.com",
  "description": "Family-owned pest control site explaining residential, commercial and property-related services."
 },
 {
  "url": "https://interhafen.com/",
  "category": "Consulting Website",
  "name": "Interhafen",
  "domain": "interhafen.com",
  "description": "Business sourcing website outlining supplier sourcing, factory verification and manufacturing partnerships in South Asia."
 },
 {
  "url": "https://palmroyaleitsolutions.com/",
  "category": "IT Solutions",
  "name": "Palm Royal It Solution",
  "domain": "palmroyaleitsolutions.com",
  "description": "Enterprise IT services site with a services overview, selected work and a route to contact the team."
 },
 {
  "url": "https://edo.org.pk/",
  "category": "Education Organization",
  "name": "Edo Organization",
  "domain": "edo.org.pk",
  "description": "Education organisation site introducing IT courses and providing admission and contact information."
 },
 {
  "url": "https://greyottergroup.com/",
  "category": "Shipping Cargo",
  "name": "Greyottergroup",
  "domain": "greyottergroup.com",
  "description": "International trade website explaining market expansion and import/export support in South America."
 },
 {
  "url": "https://mediterra.world/",
  "category": "Sports",
  "name": "Mediterra World",
  "domain": "mediterra.world",
  "description": "Malta triathlon event site with course information, distance options and registration links."
 },
 {
  "url": "https://kwekerijvdhoek.nl/",
  "category": "Garden - Plants",
  "name": "Kwekerijvdhoek",
  "domain": "kwekerijvdhoek.nl",
  "description": "Dutch plant nursery website introducing its lavender specialism, plant range and wholesale cultivation."
 },
 {
  "url": "https://www.homesellutionsinv.com/",
  "category": "Real State Property",
  "name": "Home Sellutions Inv",
  "domain": "homesellutionsinv.com",
  "description": "Home-buying company website explaining its process for requesting and reviewing a cash offer."
 },
 {
  "url": "https://ediphic.com/",
  "category": "Website",
  "name": "Ediphic",
  "domain": "ediphic.com",
  "description": "Content agency website presenting services, case studies, team information and a consultation path."
 },
 {
  "url": "https://ecoupcycleclearance.co.uk/",
  "category": "Website",
  "name": "Eco UpCycle Clearence",
  "domain": "ecoupcycleclearance.co.uk",
  "description": "Portsmouth house-clearance website covering clearance services and how to request a quote."
 },
 {
  "url": "https://jqconcrete.com/",
  "category": "Website",
  "name": "JQ Concrete",
  "domain": "jqconcrete.com",
  "description": "Concrete services project. The original link redirected to an unavailable page during review.",
  "status": "Site unavailable"
 },
 {
  "url": "https://fastlaneeventsllc.com/",
  "category": "Website",
  "name": "Fastlane wheels",
  "domain": "fastlaneeventsllc.com",
  "description": "Automotive marketing website explaining its advertising and sales support for car dealerships."
 },
 {
  "url": "https://thenewamericansolar.com/",
  "category": "Website",
  "name": "The New American Solar",
  "domain": "thenewamericansolar.com",
  "description": "Kansas City-area solar and roofing website covering installation, home improvements and completed projects."
 },
 {
  "url": "https://goodreelproductions.com/",
  "category": "Media",
  "name": "Good Reel production",
  "domain": "goodreelproductions.com",
  "description": "Video production website showcasing creative work, casting opportunities and production enquiries."
 },
 {
  "url": "https://megabasecoin.com/",
  "category": "Website",
  "name": "Megabasecoin",
  "domain": "megabasecoin.com",
  "description": "Cryptocurrency project website presenting its project overview, token information and gallery."
 },
 {
  "url": "https://shrinkjpgsize.com/blog/",
  "category": "Website",
  "name": "shrinkjpgsize",
  "domain": "shrinkjpgsize.com",
  "description": "JPEG compression blog with guides and tips about image files and reducing their size."
 },
 {
  "url": "https://allstarhouston.com/",
  "category": "Transport",
  "name": "all star Houston",
  "domain": "allstarhouston.com",
  "description": "Houston limousine website covering airport transfers, luxury transport, tours and quote requests."
 },
 {
  "url": "https://cdireland.ie/",
  "category": "Website",
  "name": "CDI",
  "domain": "cdireland.ie",
  "description": "Ireland-based detection services site covering Japanese knotweed and corrosion detection, with case studies and resources."
 },
 {
  "url": "https://zyphordistribution.com/",
  "category": "Warehouse",
  "name": "Zyphor Distribition",
  "domain": "zyphordistribution.com",
  "description": "Wholesale distribution website introducing its brand partnerships and retail account application process."
 },
 {
  "url": "https://westcoastwellnessgroup.com/",
  "category": "Therapy Product - self made site",
  "name": "West Coast Welness Group",
  "domain": "westcoastwellnessgroup.com",
  "description": "San Diego wellness clinic site outlining its red-light and PEMF services with appointment information."
 },
 {
  "url": "https://saltycrewagency.com/",
  "category": "Live staream",
  "name": "Salty Crew",
  "domain": "saltycrewagency.com",
  "description": "Creator agency website explaining its TikTok livestream support, collaboration opportunities and creator community."
 },
 {
  "url": "https://sandiegodrainguys.com/",
  "category": "Plumbering",
  "name": "Drain Guys",
  "domain": "sandiegodrainguys.com",
  "description": "San Diego plumbing website covering drain services, company information and contact options."
 },
 {
  "url": "https://unityjanitorialservices.com/",
  "category": "Website",
  "name": "Unity Jnai Torial Services",
  "domain": "unityjanitorialservices.com",
  "description": "Facility cleaning and janitorial website explaining its services and offering a walkthrough or cleaning booking."
 },
 {
  "url": "https://perryelevated.com/",
  "category": "Fba Amazon Products",
  "name": "Perry Elevated",
  "domain": "perryelevated.com",
  "description": "Product distribution website introducing the founder, the company’s approach and its product offerings."
 },
 {
  "url": "https://edvanceitservices.com/",
  "category": "IT services",
  "name": "Edvance IT Series",
  "domain": "edvanceitservices.com",
  "description": "Los Angeles managed IT and cybersecurity website with services, locations and a consultation path."
 },
 {
  "url": "https://beyondprofiles.com/",
  "category": "Self Made",
  "name": "Beyond Profiles",
  "domain": "beyondprofiles.com",
  "description": "Executive recruiting website describing its approach to hiring leadership and building teams."
 },
 {
  "url": "https://cmcid.org",
  "category": "Clean Water organization",
  "name": "Clean Water Management Council",
  "domain": "cmcid.org",
  "description": "Clean water organisation project. The original website returned a gateway error during review.",
  "status": "Site unavailable"
 },
 {
  "url": "https://blossomr.ai/",
  "category": "Website",
  "name": "Blossomr.ai",
  "domain": "blossomr.ai",
  "description": "AI outreach agency website explaining its services for sales meetings, prospecting and growth workflows."
 },
 {
  "url": "https://www.elipsium.be/",
  "category": "Website",
  "name": "Elipsium",
  "domain": "elipsium.be",
  "description": "Belgian accountancy and advisory website. The original page currently shows a notice that the site is being rebuilt.",
  "status": "Under maintenance"
 },
 {
  "url": "https://atlasonline.uk/",
  "category": "Electronics Store",
  "name": "Atlas online",
  "domain": "atlasonline.uk",
  "description": "Electronics storefront with categories including data storage, accessories, computing and consumer technology."
 },
 {
  "url": "https://landsdownrecruitment.co.uk/",
  "category": "Labours Recruitment",
  "name": "Landsdownrecuitment.co.uk",
  "domain": "landsdownrecruitment.co.uk",
  "description": "UK recruitment website outlining temporary staffing, permanent placements and workforce services."
 },
 {
  "url": "http://ccklabour.com/",
  "category": "Labour Management",
  "name": "CCK Labour",
  "domain": "ccklabour.com",
  "description": "Payroll coordination website explaining its approach to connecting payroll information, payments and work processes."
 },
 {
  "url": "https://hp2facilitiesservices.co.uk/",
  "category": "Payroll and Recruitment",
  "name": "HP2 Facilities",
  "domain": "hp2facilitiesservices.co.uk",
  "description": "Payroll and HR services website covering workforce management, pay, rewards and recruitment support."
 },
 {
  "url": "https://labourmanchester.co.uk/",
  "category": "Labour Provider",
  "name": "Labour Manchester",
  "domain": "labourmanchester.co.uk",
  "description": "UK payroll outsourcing website introducing its services and providing a contact route for employers."
 },
 {
  "url": "https://labouruk.co.uk/",
  "category": "Labour Provider",
  "name": "Labour Manchester",
  "domain": "labouruk.co.uk",
  "description": "Labour UK domain showing payroll outsourcing content branded as Labour Manchester."
 },
 {
  "url": "https://faststyleltd.co.uk/",
  "category": "Payroll Services",
  "name": "Faststyleltd.co.uk",
  "domain": "faststyleltd.co.uk",
  "description": "Payroll services website featuring managed payroll, compliance support, distribution and an example dashboard."
 },
 {
  "url": "https://apcconsultancy.uk/",
  "category": "Cloud computing encrypted using block chain tech",
  "name": "Apcconsultancy",
  "domain": "apcconsultancy.uk",
  "description": "Technology consultancy website outlining cloud, blockchain and digital security services."
 },
 {
  "url": "https://richbondlimited.uk/",
  "category": "Household products",
  "name": "Richbond Limited",
  "domain": "richbondlimited.uk",
  "description": "Wholesale catalogue for beauty, household and plastic-additive products, with trade enquiry options."
 },
 {
  "url": "https://nuarestaurant.com/",
  "category": "Website",
  "name": "nuarestaurant.com/",
  "domain": "nuarestaurant.com",
  "description": "Funchal restaurant website featuring farm-to-table brunch, its location, a gallery and table reservations."
 }
];
const PAGE_SIZE=9;
function typeOf(p){
 const t=(p.category+" "+p.name).toLowerCase();
 if(/wordpress|elementor|cms/.test(t))return "WordPress";
 if(/e\s*-?\s*commerce|store|shop|catalog|product/.test(t))return "E-commerce";
 if(/branding|graphic|creative|logo|marketing|social media|design agency/.test(t))return "Creative";
 return "Websites";
}
function makeCard(p,i){
 const card=document.createElement("article");
 card.className="pc in wn-real-project";
 card.style.setProperty("--i","0");
 const th=document.createElement("div");th.className="th";
 const img=document.createElement("img");img.loading="lazy";img.decoding="async";
 img.alt=p.imageAlt||p.name+" website preview";
 if(p.featured){th.style.background="radial-gradient(ellipse at 50% 58%, #b7d5ea 0%, #55758e 57%, #18354e 100%)";img.style.cssText="object-fit:contain;object-position:center;padding:14px 18px 4px;filter:drop-shadow(0 10px 13px #05274472)";img.width=550;img.height=274;}
 img.src=p.image||("https://s.wordpress.com/mshots/v1/"+encodeURIComponent(p.url)+"?w=1000");
 img.addEventListener("error",function(){th.classList.add("wn-preview-missing");img.style.display="none";});
 th.appendChild(img);
 const badge=document.createElement("span");badge.className="bdg";badge.textContent=p.featured?"Featured":typeOf(p);th.appendChild(badge);
 const body=document.createElement("div");body.className="bd2";
 const title=document.createElement("h3");title.textContent=p.name;body.appendChild(title);
 const small=document.createElement("small");small.textContent=p.domain;body.appendChild(small);
 const desc=document.createElement("p");desc.textContent=p.description;body.appendChild(desc);
 const tags=document.createElement("div");tags.className="tg";
 for(const v of [typeOf(p),p.featured?"Dubai, UAE":"Website",p.status||"Live project"]){const tag=document.createElement("span");tag.textContent=v;tags.appendChild(tag)}
 body.appendChild(tags);
 const link=document.createElement("a");link.className="lk";link.href=p.url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Visit original website ↗";link.style.cssText="display:inline-block;margin-top:12px;text-decoration:none;cursor:pointer";body.appendChild(link);
 const bar=document.createElement("i");bar.className="bar";card.append(th,body,bar);
 card.tabIndex=0;card.setAttribute("role","link");card.setAttribute("aria-label","Open "+p.name+" website");
 const go=()=>window.open(p.url,"_blank","noopener,noreferrer");
 card.addEventListener("click",e=>{if(!e.target.closest("a"))go()});
 card.addEventListener("keydown",e=>{if(e.target===card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go()}});
 return card;
}
function init(){
 const grid=document.querySelector("#vp #pgrid"),filters=document.querySelector("#vp #pfl"),counter=document.querySelector("#vp #pcnt");
 if(!grid||!filters||!counter)return;
 const hero=document.querySelector("#vp .ph2 .lead2");
 if(hero)hero.textContent="Explore website projects across industries. Browse by category, read what each site offers and visit the original website.";
 let query="",category="All",page=1;
 let search=document.querySelector("#wn-p-search"),pager=document.querySelector("#wn-pagination");
 if(search){const clone=search.cloneNode(true);search.replaceWith(clone);search=clone}
 if(pager){const clone=pager.cloneNode(false);pager.replaceWith(clone);pager=clone}
 if(!pager){pager=document.createElement("div");pager.id="wn-pagination";pager.className="wn-pages"}
 // Keep search and category filters above; pagination belongs after all visible cards.
 grid.after(pager);
 pager.setAttribute("aria-label","Portfolio page navigation");
 if(!document.getElementById("wn-pagination-bottom-style")){
   const style=document.createElement("style");
   style.id="wn-pagination-bottom-style";
   style.textContent="#vp #wn-pagination{display:flex!important;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;margin:36px auto 48px!important;padding:0 12px;width:100%;position:static!important;float:none!important}#vp #wn-pagination button{min-width:40px;cursor:pointer}#vp #wn-pagination button:disabled{cursor:default;opacity:.4}@media(max-width:600px){#vp #wn-pagination{gap:6px;margin:24px auto 34px!important}#vp #wn-pagination button{min-width:35px}}";
   document.head.append(style);
 }
 const types=["All","Websites","WordPress","E-commerce","Creative"];
 const grouped=PROJECTS.map(p=>({...p,type:typeOf(p)}));
 function button(text,onClick,selected,disabled){const el=document.createElement("button");el.type="button";el.textContent=text;if(selected){el.className="on current";el.setAttribute("aria-current","page")}el.disabled=!!disabled;el.addEventListener("click",onClick);return el}
 function render(scroll){
   const matches=grouped.filter(p=>(category==="All"||p.type===category)&&(!query||[p.name,p.domain,p.category,p.type,p.description].join(" ").toLowerCase().includes(query)));
   const totalPages=Math.max(1,Math.ceil(matches.length/PAGE_SIZE));page=Math.min(page,totalPages);
   filters.replaceChildren();
   for(const t of types){const n=t==="All"?grouped.length:grouped.filter(p=>p.type===t).length;const b=button(t+" "+n,()=>{category=t;page=1;render(false)},category===t,false);filters.append(b)}
   const start=(page-1)*PAGE_SIZE;
   const cards=matches.slice(start,start+PAGE_SIZE).map((p,i)=>makeCard(p,start+i));
   grid.replaceChildren(...cards);
   counter.textContent=matches.length+" projects · Page "+page+" of "+totalPages;
   pager.replaceChildren();
   if(matches.length){pager.append(button("‹ Prev",()=>{page--;render(true)},false,page===1));
     for(let i=1;i<=totalPages;i++)pager.append(button(String(i),()=>{page=i;render(true)},i===page,false));
     pager.append(button("Next ›",()=>{page++;render(true)},false,page===totalPages))}
   if(scroll)grid.scrollIntoView({behavior:"smooth",block:"start"});
 }
 if(search)search.addEventListener("input",()=>{query=search.value.trim().toLowerCase();page=1;render(false)});
 render(false);
 document.documentElement.dataset.wnLivePortfolio=String(PROJECTS.length);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
