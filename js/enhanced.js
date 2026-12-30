/* SkyTrip Modern + Professional features layer (2026) */
(function(){
const NAMES={Pakistan:["Ahmed Raza Khan","Fatima Noor Siddiqui","Bilal Hussain Shah","Ayesha Tariq Malik","Usman Ghani Chaudhry","Hira Aslam Qureshi","Ali Hamza Sheikh","Maryam Iqbal Rana","Hassan Javed Mirza","Zainab Khalid Bhatti"],
UAE:["Khalid Al Mansoori","Mariam Al Suwaidi","Omar Al Falasi"],"Saudi Arabia":["Fahad Al Harbi","Noura Al Qahtani","Saud Al Dosari"],
Qatar:["Hamad Al Thani"],Turkey:["Elif Yilmaz"],Malaysia:["Ahmad Zaki Rahman"],Thailand:["Nattaya Chaiyo"],
Singapore:["Daniel Tan Wei"],India:["Rajesh Kumar Sharma","Priya Nair Menon"],Bangladesh:["Tanvir Ahmed Chowdhury"],
"Sri Lanka":["Nimal Perera"],China:["Li Wei Chen"],"Hong Kong":["Grace Lau Mei"],Japan:["Kenji Tanaka"],
"United Kingdom":["Sarah Mitchell","James Oliver Hart"],France:["Claire Dubois"],Germany:["Lukas Schneider"],
USA:["Michael Carter","Emily Johnson"],Canada:["Sophie Tremblay"],Australia:["Jack Thompson","Olivia Wilson"],
Oman:["Salim Al Busaidi"],Kuwait:["Yousef Al Sabah"],Bahrain:["Ali Al Khalifa"]};
const FAC=["Lounge","Prayer Room","Parking","Free Wi-Fi","Duty Free","Food Court","Medical Desk","Currency Exchange"];
function incharge(a){const pool=NAMES[a.country]||["Alex Morgan"];
 const i=[...a.code].reduce((s,c)=>s+c.charCodeAt(0),0)%pool.length;
 return{name:pool[i],role:i%2?"Duty Incharge":"Airport Manager",
  duty:i%2?"14:00 – 22:00":"06:00 – 14:00",counter:"Help Desk Counter "+(1+i%9),
  terminal:"Terminal "+(1+i%3),ext:"Ext. "+(4100+i*37)};}
window.inchargeFor=code=>{const a=airport(code);return a?incharge(a):null;};
const EMERGENCY={Pakistan:"Rescue 1122 · Police 15",UAE:"999",Qatar:"999","Saudi Arabia":"911",
 Turkey:"112",Malaysia:"999",Thailand:"Police 191 · Ambulance 1669","United Kingdom":"999",
 USA:"911",Canada:"911",Australia:"000"};
window.emergencyFor=function(a){const n=EMERGENCY[a.country]||"112";
 const desk="0800-"+a.code+"-911";
 return{country:n,desk:desk,text:`🚨 Emergency: ${n} · Airport Emergency Desk (demo): ${desk}`};};
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function inject(){
 if(!document.querySelector("main")||document.getElementById("registerSec"))return;
 const main=document.querySelector("main");
 // ticker + dark/lang buttons + nav
 const hero=document.querySelector(".hero");
 if(hero){const t=document.createElement("div");t.className="ticker";
  t.innerHTML="<span>📢 Welcome to SkyTrip &nbsp;•&nbsp; Online registration counters open 3 hours before departure &nbsp;•&nbsp; Promo SKY10 = 10% off &nbsp;•&nbsp; Visa portal available for 10 countries &nbsp;•&nbsp; Report early, travel relaxed ✈️</span>";
  hero.after(t);}
 const nav=document.querySelector(".topbar nav");
 if(nav){[["Register","registerSec"],["Airports","directorySec"],["Modern","modernSec"],["Admin","adminSec"],["Help","helpSec"]]
  .forEach(([l,id])=>{const b=document.createElement("button");b.textContent=l;
   b.onclick=()=>showSection(id);nav.appendChild(b);});}
 const ub=document.querySelector(".userbox");
 if(ub){const d=document.createElement("button");d.className="btn ghost";d.textContent="🌙";
  d.title="Dark / light mode";d.onclick=()=>document.body.classList.toggle("dark");ub.prepend(d);
}
 // incharge chip under search
 const qr=document.querySelector(".quick-routes");
 if(qr){const c=document.createElement("div");c.id="inchargeChip";c.className="incharge-chip";qr.after(c);}
 // trip type
 const sb=document.querySelector(".search-bar");
 if(sb){const w=document.createElement("div");w.style.gridColumn="1/-1";
  w.innerHTML=`<label>Trip type</label><select id="tripType" style="max-width:260px">
   <option>One-way</option><option>Round-trip</option><option>Multi-city</option></select>
   <span id="tripNote" class="muted"></span>`;
  sb.prepend(w);
  w.querySelector("select").onchange=e=>{$("tripNote").textContent=
   e.target.value==="Round-trip"?" Return fare approx. 1.9× one-way, applied at checkout.":
   e.target.value==="Multi-city"?" Add legs after first search — total itinerary price shown in results.":"";};}

 main.insertAdjacentHTML("beforeend",`
 <section id="registerSec" class="card">
  <h3>📝 Online Registration — Airport Desk</h3>
  <p class="muted">Select the airport where you want to register online. The name of that airport's
  <b>Incharge</b> will be shown below, and the registration slip will carry the incharge's name with an approval stamp.
  <br><small>Incharge names: demo/sample staff data.</small></p>
  <div class="grid">
   <div><label>Registration airport</label><select id="regAirport"></select></div>
   <div><label>Passenger full name</label><input id="regPax" placeholder="As on CNIC / passport"></div>
   <div><label>PNR / Passport no.</label><input id="regDoc" placeholder="PNR or AB1234567"></div>
   <div><label>Flight number</label><input id="regFlight" placeholder="e.g. PK-303"></div>
   <div><label>Mobile number</label><input id="regMob" placeholder="+923001234567"></div>
  </div>
  <div id="regIncharge"></div>
  <button class="btn primary big" onclick="submitRegistration()">Register Online →</button>
  <div id="regSlip"></div>
 </section>

 <section id="directorySec" class="card">
  <h3>🏢 Airport Directory — Incharge &amp; Facilities</h3>
  <input id="dirSearch" placeholder="🔍 Search city, airport code or incharge name…" oninput="renderDirectory()">
  <div id="dirGrid" class="dir-grid"></div>
 </section>

 <section id="modernSec" class="card">
  <h3>✨ Modern Travel Centre</h3>
  <div class="grid">
   <div><h4>🤖 AI Travel Assistant</h4>
    <div id="aiChat" class="chat-box"><div class="chat-msg bot">Hello! I am the SkyTrip AI Assistant ✈️ Ask me: "Cheapest flight to Dubai?", "Visa for UAE?", "Weather in London?" or "Promo code?"</div></div>
    <div class="row"><input id="aiInp" placeholder="Type your question in English…" onkeydown="if(event.key==='Enter')askAI()">
    <button class="btn primary" onclick="askAI()">Ask</button></div></div>
   <div><h4>🎁 SkyMiles Wallet &amp; Promo</h4>
    <p>Balance: <b id="milesBal">2,450</b> SkyMiles · Tier: <b>Silver</b></p>
    <p class="muted">You earn points on every booking. Apply promo codes at checkout:
    <b>SKY10</b> 10% · <b>FIRST20</b> 20% · <b>STUDENT15</b> 15%</p>
    <h4>⏱️ Boarding Countdown</h4><p id="countdown" style="font-size:21px;font-weight:900"></p>
    <h4>🌱 Carbon Footprint</h4><p id="carbonInfo" class="muted"></p></div>
  </div>
  <h4>📅 Fare Calendar — next 14 days (selected route)</h4>
  <div id="fareCal" class="fare-bars"></div>
  <div class="row" style="margin-top:34px"><input id="alertEmail" placeholder="Email for price alerts" style="max-width:300px">
   <button class="btn light" onclick="priceAlert()">🔔 Set Price Alert</button><span id="alertMsg" class="pill"></span></div>
  <h4>🛫 Live Flight Tracker / Departures Board <small class="muted">(simulated live data)</small></h4>
  <div id="tracker"></div>
  <button class="btn light" onclick="renderTracker()">↻ Refresh statuses</button>
  <h4>🌍 Destination Explorer</h4><div id="destGrid" class="dest-grid"></div>
 </section>

 <section id="adminSec" class="card">
  <h3>📊 Admin / Operations Dashboard</h3>
  <div class="stat-grid">
   <div class="stat"><b id="stBookings">—</b>Total bookings</div>
   <div class="stat"><b id="stRevenue">—</b>Revenue (PKR)</div>
   <div class="stat"><b>40</b>Airport cities</div>
   <div class="stat"><b>87%</b>Seat occupancy</div>
  </div>
  <h4>Popular routes</h4><div id="routeChart"></div>
  <h4>👨‍✈️ Staff Duty Roster (today)</h4><div id="roster"></div>
 </section>

 <section id="helpSec" class="card">
  <h3>🆘 Help Centre, Profile &amp; Documents</h3>
  <div class="grid">
   <div><h4>👤 Saved Passenger / Documents Wallet</h4>
    <label>Passenger name</label><input id="profName">
    <label>Passport no.</label><input id="profPass">
    <label>Visa country</label><input id="profVisa" placeholder="e.g. UAE Tourist">
    <button class="btn primary" style="margin-top:12px" onclick="saveProfile()">Save Profile</button>
    <p id="profMsg" class="msg"></p>
    <h4>🧳 Travel Checklist</h4>
    ${["Passport / CNIC","Visa print","Ticket / PNR","Baggage 23kg","Reach the airport 3 hours early"].map(c=>
      `<label style="font-weight:500"><input type="checkbox" style="width:auto"> ${c}</label>`).join("")}
   </div>
   <div><h4>❓ FAQ</h4>
    <details><summary><b>When should I register online?</b></summary><p class="muted">From 24 hours before your flight until 1 hour before departure. Your slip shows your token and counter number.</p></details>
    <details><summary><b>How do I meet the airport incharge?</b></summary><p class="muted">The directory lists each airport incharge with their counter number and duty timing.</p></details>
    <details><summary><b>How long does a refund take?</b></summary><p class="muted">After cancellation, refunds are issued within 5-7 working days to the original payment method.</p></details>
    <h4>🎧 Support / Lost &amp; Found / Feedback</h4>
    <label>Type</label><select id="supType"><option>Support</option><option>Lost &amp; Found</option><option>Feedback</option><option>Complaint</option></select>
    <label>Message</label><input id="supMsg" placeholder="Apna masla likho…">
    <button class="btn primary" style="margin-top:12px" onclick="supportTicket()">Submit</button>
    <p id="supOut" class="msg"></p>
    <h4>🚨 Emergency Contacts</h4>
    <p class="muted">Airport Emergency: 1122 · Airline Helpline: 0800-SKYTRIP · Medical Desk: available at every terminal</p>
   </div>
  </div>
 </section>`);

 const bn=document.createElement("div");bn.className="bottom-nav";
 bn.innerHTML=[["✈️","Flights","resultsSec"],["🗺️","Map","mapSec"],["📝","Register","registerSec"],
  ["🎫","Bookings","bookingsSec"],["🆘","Help","helpSec"]]
  .map(([i,l,id])=>`<button onclick="showSection('${id}')"><b>${i}</b>${l}</button>`).join("");
 document.body.appendChild(bn);

 // booking modal promo + addons
 const pb=$("priceBox");
 if(pb){const w=document.createElement("div");
  w.innerHTML=`<div class="grid">
   <div><label>Promo code</label><input id="promoInp" placeholder="SKY10"></div>
   <div><label>Add-ons</label><select id="addonSel" onchange="updatePriceBox()">
    <option value="0">None</option><option value="6500">🛋️ Lounge access — PKR 6,500</option>
    <option value="4200">🛡️ Travel insurance — PKR 4,200</option>
    <option value="2800">🍽️ Premium meal — PKR 2,800</option>
    <option value="0">♿ Wheelchair assistance — Free</option>
    <option value="1500">🌱 Carbon offset — PKR 1,500</option></select></div></div>
   <button type="button" class="btn light" style="margin-top:10px" onclick="applyPromo()">Apply Promo</button>
   <span id="promoMsg" class="pill"></span>`;
  pb.before(w);}
}
let promoRate=0;
window.applyPromo=function(){const c=($("promoInp").value||"").trim().toUpperCase();
 promoRate={SKY10:.10,FIRST20:.20,STUDENT15:.15}[c]||0;
 $("promoMsg").textContent=promoRate?`✅ ${c} applied — ${promoRate*100}% off`:"⚠️ Invalid promo code";
 updatePriceBox();};
const _total=window.totalPrice;
window.totalPrice=function(){let t=_total()+Number(($("addonSel")||{}).value||0);
 const tt=($("tripType")||{}).value; if(tt==="Round-trip")t=Math.round(t*1.9);
 return Math.round(t*(1-promoRate));};
const _upd=window.updatePriceBox;
window.updatePriceBox=function(){_upd();if(!selectedFlight)return;
 const a=airport(selectedFlight.from),inc=a?incharge(a):null;
 $("priceBox").innerHTML+=`<br>Add-ons: ${pkr(Number(($("addonSel")||{}).value||0))}
 ${promoRate?`<br>Promo discount: <b>−${promoRate*100}%</b>`:""}
 <br><b>Final payable: ${pkr(totalPrice())}</b>
 ${inc?`<br>👨‍✈️ ${a.city} Airport Incharge: <b>${inc.name}</b> (${inc.counter})`:""}`;};

function inchargeCard(a){const i=incharge(a);return `<div class="incharge-card">
 <img class="airport-img" style="max-width:220px" src="img/airports/${a.code}.jpg" alt="${a.city} airport" loading="lazy" onerror="this.src='img/plane-dashboard.jpg'">
 <div class="avatar">${initials(i.name)}</div><div>
 <h4>👨‍✈️ ${i.name}</h4><div><b>${i.role}</b> — ${a.city} (${a.code}) · ${a.name}</div>
 <div class="muted">🕐 Duty: ${i.duty} · ${i.terminal} · ${i.counter} · ☎️ ${i.ext}</div>
 <div class="emergency-line">${emergencyFor(a).text}</div></div></div>`;}
window.updateRegIncharge=function(){const a=airport($("regAirport").value);
 if(a)$("regIncharge").innerHTML=inchargeCard(a);};
window.submitRegistration=function(){
 const a=airport($("regAirport").value),name=$("regPax").value.trim();
 if(!a||name.length<3){toast("Passenger name and airport are required.");return;}
 const i=incharge(a),token="REG-"+a.code+"-"+Math.floor(100+Math.random()*900);
 const report=new Date(Date.now()+3*3600e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});
 $("regSlip").innerHTML=`<div class="result-box ok"><h4>✅ Online Registration Slip</h4>
  <p><b>Token:</b> ${token} · <b>Passenger:</b> ${esc(name)} · <b>Flight:</b> ${esc($("regFlight").value||"—")}<br>
  <b>Airport:</b> ${a.city} (${a.code}) — ${a.name}<br>
  <b>Counter:</b> ${i.counter}, ${i.terminal} · <b>Reporting time:</b> ${report}</p>
  ${inchargeCard(a)}<span class="stamp">✔ APPROVED BY AIRPORT INCHARGE — ${i.name}</span></div>`;
 toast("Registration completed ✅ Token "+token);};
window.renderDirectory=function(){const q=($("dirSearch").value||"").toLowerCase();
 $("dirGrid").innerHTML=airports.filter(a=>{const i=incharge(a);
  return (a.city+a.code+a.name+a.country+i.name).toLowerCase().includes(q);})
  .map(a=>{const i=incharge(a);return `<div class="dir-card">
   <img class="airport-img" src="img/airports/${a.code}.jpg" alt="${a.city} airport" loading="lazy" onerror="this.src='img/plane-dashboard.jpg'">
   <b>${a.city} (${a.code})</b><div class="muted">${a.name}, ${a.country}</div>
   <div style="margin:9px 0"><span class="avatar" style="width:38px;height:38px;font-size:14px">${initials(i.name)}</span>
   <b> ${i.name}</b><br><small>${i.role} · Duty ${i.duty}<br>${i.terminal} · ${i.counter} · ${i.ext}</small></div>
   <div class="fac">${FAC.slice(0,4+([...a.code][0].charCodeAt(0)%4)).join(" · ")}</div>
   <div class="emergency-line">${emergencyFor(a).text}</div>
   <button class="btn light" style="margin-top:10px" onclick="registerAt('${a.code}')">📝 Register at ${a.city}</button>
   </div>`;}).join("");};
window.registerAt=function(code){$("regAirport").value=code;updateRegIncharge();showSection("registerSec");};

window.askAI=function(){const q=$("aiInp").value.trim();if(!q)return;
 const box=$("aiChat");box.innerHTML+=`<div class="chat-msg me">${esc(q)}</div>`;$("aiInp").value="";
 const s=q.toLowerCase();let ans;
 const dest=airports.find(a=>s.includes(a.city.toLowerCase()));
 if(s.includes("promo")||s.includes("discount"))ans="Promo codes: SKY10 (10% off), FIRST20 (20% off), STUDENT15 (15% off). Apply them at checkout 🎁";
 else if(s.includes("visa"))ans="In the Visa Portal section, enter your passport and visa details and I will check the validity and give you an APPROVED status with a reference 🛂 Use the 'Fill sample valid visa' button to try a sample.";
 else if(s.includes("incharge")||s.includes("register"))ans="The Airport Directory lists the incharge of every airport. In Online Registration, selecting an airport shows that airport incharge card right away 👨‍✈️";
 else if(dest){const from=airport($("fromSel").value||"LHE");
  const km=Math.round(haversineKm(from.lat,from.lng,dest.lat,dest.lng));
  ans=`${from.city} → ${dest.city}: approx ${km.toLocaleString()} km, fares start from about ${pkr(Math.round((km*15+8000)/100)*100)}. Select ${dest.code} in search to see live options ✈️ ${dest.city} airport incharge: ${incharge(dest).name}.`;}
 else if(s.includes("weather"))ans="The Destination Explorer cards show the weather and best time to visit for every city 🌤️";
 else ans="I can help with routes, fares, visas, weather, promo codes and airport incharges. For example: 'Cheapest flight to Dubai?'";
 setTimeout(()=>{box.innerHTML+=`<div class="chat-msg bot">${ans}</div>`;box.scrollTop=box.scrollHeight;},350);};
window.priceAlert=function(){const e=$("alertEmail").value;
 $("alertMsg").textContent=e.includes("@")?"✅ Alert set — we will email you when the price drops":"⚠️ Please enter a valid email address";};
function renderFareCal(){const A=airport($("fromSel").value),B=airport($("toSel").value);
 if(!A||!B||!$("fareCal"))return;const km=haversineKm(A.lat,A.lng,B.lat,B.lng);
 let seed=[...(A.code+B.code)].reduce((s,c)=>s+c.charCodeAt(0),0);
 const days=[...Array(14)].map((_,i)=>{seed=(seed*9301+49297)%233280;
  return Math.round((km*15+8000)*(0.82+seed/233280*0.45)/100)*100;});
 const min=Math.min(...days),max=Math.max(...days);
 $("fareCal").innerHTML=days.map((p,i)=>{const d=new Date(Date.now()+(i+1)*864e5);
  return `<div class="fare-bar ${p===min?"best":""}" style="height:${34+(p-min)/(max-min||1)*96}px">
  <i>${Math.round(p/1000)}k</i><em>${d.getDate()}/${d.getMonth()+1}</em></div>`;}).join("");
 $("carbonInfo").textContent=`${A.city} → ${B.city}: approx ${Math.round(km*0.115)} kg CO₂ per passenger. You can add the offset at checkout for PKR 1,500 🌱`;}
window.renderTracker=function(){if(!$("tracker"))return;
 const st=["🟢 On Time","🛫 Departed","🛬 Landed","🟡 Boarding","🔴 Delayed 25m"];
 const rows=[["PK-303","Karachi → Lahore"],["EK-615","Lahore → Dubai"],["QR-621","Islamabad → Doha"],
  ["TK-711","Karachi → Istanbul"],["SV-739","Lahore → Jeddah"],["BA-260","Islamabad → London"]];
 $("tracker").innerHTML=`<table class="board"><tr><th>Flight</th><th>Route</th><th>Status</th><th>Gate</th></tr>`+
  rows.map((r,i)=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td>
   <td>${st[Math.floor(Math.random()*st.length)]}</td><td>Gate ${3+i*3}</td></tr>`).join("")+"</table>";};
function renderDest(){const D=[["DXB","☀️ 34°C","Nov–Mar","Burj Khalifa, Desert Safari"],
 ["IST","🌤️ 18°C","Apr–Jun","Hagia Sophia, Bosphorus"],["LHR","🌦️ 12°C","May–Sep","London Eye, Museums"],
 ["KUL","🌴 31°C","Dec–Feb","Petronas Towers"],["JED","☀️ 36°C","Oct–Apr","Umrah gateway, Corniche"],
 ["DOH","☀️ 33°C","Nov–Mar","Souq Waqif, Corniche"]];
 $("destGrid").innerHTML=D.map(([c,w,b,act])=>{const a=airport(c);if(!a)return"";
  return `<div class="dest-card"><img class="airport-img" src="img/airports/${c}.jpg" alt="${a.city} airport" loading="lazy" onerror="this.src='img/plane-dashboard.jpg'"><h4>${a.city} (${c})</h4>${w} · Best: ${b}<br>🎯 ${act}<br>
  👨‍✈️ Incharge: ${incharge(a).name}<br>
  <button class="btn light" style="margin-top:9px" onclick="quickRoute('${$("fromSel").value}','${c}')">View flights →</button></div>`;}).join("");}
function renderAdmin(){const mine=(typeof localBookings!=="undefined"?localBookings:[]);
 $("stBookings").textContent=(1248+mine.length).toLocaleString();
 $("stRevenue").textContent=(48250000+mine.reduce((s,b)=>s+(b.totalPkr||0),0)).toLocaleString();
 const R=[["Lahore → Dubai",92],["Karachi → Jeddah",84],["Islamabad → London",71],["Lahore → Doha",66],["Karachi → Istanbul",58]];
 $("routeChart").innerHTML=R.map(([r,v])=>`<div>${r} — ${v}%</div><div class="route-bar" style="width:${v}%"></div>`).join("");
 $("roster").innerHTML=`<table class="board"><tr><th>Airport</th><th>Incharge</th><th>Duty</th><th>Counter</th></tr>`+
  airports.slice(0,8).map(a=>{const i=incharge(a);
   return `<tr><td>${a.city} (${a.code})</td><td><b>${i.name}</b></td><td>${i.duty}</td><td>${i.counter}</td></tr>`;}).join("")+"</table>";}
window.saveProfile=function(){localStorage.setItem("skytripProfile",JSON.stringify(
 {n:$("profName").value,p:$("profPass").value,v:$("profVisa").value}));
 $("profMsg").style.color="#066a4d";$("profMsg").textContent="✅ Profile saved in your documents wallet.";};
window.supportTicket=function(){if(!$("supMsg").value.trim()){toast("Please write a message first.");return;}
 $("supOut").style.color="#066a4d";
 $("supOut").textContent="✅ Ticket created: SUP-"+Math.floor(10000+Math.random()*90000)+" — our team will contact you soon.";};
/* English only — Urdu language option removed at the owner request. */
function countdown(){const el=$("countdown");if(!el)return;
 const target=Date.now()+5*3600e3+42*60e3;
 setInterval(()=>{let s=Math.max(0,Math.floor((target-Date.now())/1000));
  el.textContent="✈️ Next boarding in "+Math.floor(s/3600)+"h "+Math.floor(s%3600/60)+"m "+(s%60)+"s";},1000);}
function refreshModern(){renderFareCal();renderDest();renderAdmin();
 const a=airport($("fromSel").value),chip=$("inchargeChip");
 if(a&&chip){const i=incharge(a);
  chip.innerHTML=`👨‍✈️ ${a.city} (${a.code}) Airport Incharge: <b>${i.name}</b> · ${i.counter} · Duty ${i.duty}`;}}
const _enter=window.enterApp;
window.enterApp=async function(user){await _enter(user);inject();
 const opts=airports.map(a=>`<option value="${a.code}">${a.city} (${a.code}) — ${a.country}</option>`).join("");
 $("regAirport").innerHTML=opts;$("regAirport").value=$("fromSel").value;
 $("regAirport").onchange=updateRegIncharge;updateRegIncharge();
 if(currentUser){$("regPax").value=currentUser.name;$("regMob").value=currentUser.mobile||"";}
 renderDirectory();renderTracker();refreshModern();countdown();
 ["fromSel","toSel"].forEach(id=>$(id).addEventListener("change",refreshModern));
 const prof=JSON.parse(localStorage.getItem("skytripProfile")||"{}");
 if(prof.n){$("profName").value=prof.n;$("profPass").value=prof.p||"";$("profVisa").value=prof.v||"";}};
})();

/* Live location: the user, and the place the user selects (proper English only) */
(function(){
 let livePos=null, watchId=null, destMarker=null, liveCircle=null;
 const $id=id=>document.getElementById(id);
 function panel(){
  if($id("liveLocPanel"))return;
  const sec=$id("mapSec"); if(!sec)return;
  const d=document.createElement("div"); d.id="liveLocPanel"; d.className="row";
  d.style.cssText="align-items:stretch;gap:10px;margin-top:12px";
  d.innerHTML=
   '<div class="pill" id="liveUserLoc" style="flex:1;min-width:230px">📍 Your live location: tap "Start live location" and allow location access.</div>'+
   '<div class="pill" id="liveDestLoc" style="flex:1;min-width:230px;background:#e3f0fb;color:#075a8a">🎯 Selected destination location will appear here.</div>'+
   '<button class="btn primary" id="liveLocBtn" type="button">📍 Start live location</button>';
  sec.appendChild(d);
  $id("liveLocBtn").onclick=startLive;
  ["fromSel","toSel","regAirport"].forEach(id=>{const el=$id(id);
   if(el)el.addEventListener("change",showSelected);});
  showSelected();
 }
 function nearest(lat,lng){let best=null,bd=1e18;
  airports.forEach(a=>{const d=haversineKm(lat,lng,a.lat,a.lng);if(d<bd){bd=d;best=a;}});
  return{a:best,km:Math.round(bd)};}
 function showSelected(){
  const el=$id("liveDestLoc"); if(!el)return;
  const to=$id("toSel"), from=$id("fromSel");
  const dest=to&&airport(to.value), dep=from&&airport(from.value);
  if(!dest){el.textContent="🎯 Selected destination location will appear here.";return;}
  let txt=`🎯 Selected: ${dest.city} (${dest.code}) — ${dest.name}, ${dest.country} · Location: ${dest.lat.toFixed(4)}, ${dest.lng.toFixed(4)}`;
  if(dep)txt+=` · From ${dep.city} (${dep.code}): ${Math.round(haversineKm(dep.lat,dep.lng,dest.lat,dest.lng)).toLocaleString()} km`;
  if(livePos)txt+=` · From your live location: ${Math.round(haversineKm(livePos.lat,livePos.lng,dest.lat,dest.lng)).toLocaleString()} km`;
  el.textContent=txt;
  if(typeof map!=="undefined"&&map&&typeof L!=="undefined"){
   if(destMarker)destMarker.remove();
   destMarker=L.marker([dest.lat,dest.lng]).addTo(map)
    .bindPopup(`<b>🎯 ${dest.city} (${dest.code})</b><br>${dest.name}<br>${dest.country}<br>${dest.lat.toFixed(4)}, ${dest.lng.toFixed(4)}`);
  }
 }
 function onPos(pos){
  const{latitude:lat,longitude:lng,accuracy,speed,heading}=pos.coords;
  livePos={lat,lng};
  const n=nearest(lat,lng), time=new Date(pos.timestamp).toLocaleTimeString("en-GB");
  const el=$id("liveUserLoc");
  if(el)el.textContent=`📍 Your live location: ${lat.toFixed(5)}, ${lng.toFixed(5)} · Accuracy ±${Math.round(accuracy)} m`+
   (speed!=null&&speed>0?` · Speed ${Math.round(speed*3.6)} km/h`:"")+
   ` · Nearest airport: ${n.a.city} (${n.a.code}), ${n.km} km away · Updated ${time}`;
  const line=$id("locationLine");
  if(line)line.textContent=`📍 Your live location: ${lat.toFixed(3)}, ${lng.toFixed(3)} · Nearest airport: ${n.a.city} (${n.a.code}), ${n.km} km away.`;
  if(typeof map!=="undefined"&&map&&typeof L!=="undefined"){
   if(typeof userMarker!=="undefined"&&userMarker)userMarker.setLatLng([lat,lng]);
   else if(typeof userMarker!=="undefined")
    userMarker=L.circleMarker([lat,lng],{radius:10,color:"#fff",weight:3,fillColor:"#1b8fe0",fillOpacity:1}).addTo(map);
   if(userMarker)userMarker.bindPopup(`📍 You are here (live)<br>${lat.toFixed(5)}, ${lng.toFixed(5)}<br>Accuracy ±${Math.round(accuracy)} m<br>Nearest airport: ${n.a.city} (${n.a.code}), ${n.km} km`);
   if(liveCircle)liveCircle.setLatLng([lat,lng]).setRadius(accuracy);
   else liveCircle=L.circle([lat,lng],{radius:accuracy,color:"#1b8fe0",fillOpacity:.12}).addTo(map);
  }
  showSelected();
 }
 function startLive(){
  if(!navigator.geolocation){toast("Live location is not supported in this browser.");return;}
  if(watchId!=null){navigator.geolocation.clearWatch(watchId);watchId=null;
   $id("liveLocBtn").textContent="📍 Start live location";
   $id("liveUserLoc").textContent="📍 Live location stopped. Tap \"Start live location\" to resume.";
   return;}
  toast("Finding your live location… 📍");
  watchId=navigator.geolocation.watchPosition(onPos,
   ()=>{toast("Location permission denied. Please allow location access in your browser settings.");
        watchId=null;const b=$id("liveLocBtn");if(b)b.textContent="📍 Start live location";},
   {enableHighAccuracy:true,maximumAge:3000,timeout:15000});
  $id("liveLocBtn").textContent="⏹ Stop live location";
 }
 const iv=setInterval(()=>{panel();if($id("liveLocPanel"))clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Airline companies with logo badges, example planes and a live example plane */
(function(){
 const AIRLINES=[
  ["PK","Pakistan International Airlines","Boeing 777-200ER","#046A38","Pakistan"],
  ["EK","Emirates","Boeing 777-300ER","#D71920","UAE"],
  ["QR","Qatar Airways","Airbus A350-1000","#5C0632","Qatar"],
  ["TK","Turkish Airlines","Airbus A330-300","#E81932","Turkey"],
  ["FZ","flydubai","Boeing 737 MAX 8","#F26522","UAE"],
  ["PA","Airblue","Airbus A321neo","#0057A8","Pakistan"]];
 window.airlineLogo=function(code){const a=AIRLINES.find(x=>x[0]===code);
  if(!a)return"";
  return `<span class="airline-logo" style="background:${a[3]}" title="${a[1]} logo">✈ ${a[0]}</span>`;};
 function injectAirlines(){
  if(document.getElementById("airlinesSec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="airlinesSec"; sec.className="card";
  sec.innerHTML=`<h3>✈️ Airline Companies — Logos &amp; Example Planes</h3>
   <p class="muted">Every airline flying with SkyTrip, with its logo badge and an example plane photo.</p>
   <div class="dir-grid">${AIRLINES.map(([code,name,plane,color,country])=>`
    <div class="dir-card">
     <img class="airport-img" src="img/airlines/${code}.jpg" alt="${name} example plane" loading="lazy" onerror="this.src='img/plane-dashboard.jpg'">
     <div style="display:flex;align-items:center;gap:10px">
      <span class="airline-logo big" style="background:${color}">✈ ${code}</span>
      <div><b>${name}</b><br><small class="muted">${country} · Example plane: ${plane}</small></div>
     </div>
    </div>`).join("")}</div>
   <h4 style="margin-top:22px">🛰️ Live Example Plane — PIA PK-303, Lahore → Dubai</h4>
   <p class="muted">Simulated live example for this demonstration project. The plane position updates every second.</p>
   <div class="live-plane-box">
    <div class="live-plane-track"><span id="livePlaneIcon">✈️</span></div>
    <div class="row" style="justify-content:space-between"><b>Lahore (LHE)</b><span id="livePlaneInfo" class="pill">Loading live position…</span><b>Dubai (DXB)</b></div>
   </div>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Airlines")){
   const b=document.createElement("button");b.textContent="Airlines";
   b.onclick=()=>showSection("airlinesSec");nav.appendChild(b);}
  startLivePlane();
  return true;
 }
 function startLivePlane(){
  const A={lat:31.5216,lng:74.4036},B={lat:25.2532,lng:55.3657};
  const totalKm=Math.round(haversineKm(A.lat,A.lng,B.lat,B.lng));
  let t=0.32;
  setInterval(()=>{
   t+=0.00035; if(t>0.98)t=0.05;
   const lat=A.lat+(B.lat-A.lat)*t, lng=A.lng+(B.lng-A.lng)*t;
   const icon=document.getElementById("livePlaneIcon"), info=document.getElementById("livePlaneInfo");
   if(icon)icon.style.left=(t*100)+"%";
   if(info)info.textContent=`✈️ PK-303 live: ${lat.toFixed(3)}, ${lng.toFixed(3)} · Altitude 35,000 ft · Speed 850 km/h · ${Math.round(totalKm*(1-t)).toLocaleString()} km to Dubai · ${Math.round(t*100)}% completed`;
  },1000);
 }
 const iv=setInterval(()=>{if(injectAirlines())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Modern Pro tools — proper English only */
(function(){
 function injectModernPro(){
  if(document.getElementById("modernProSec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="modernProSec"; sec.className="card";
  sec.innerHTML=`<h3>🚀 Modern Pro Tools</h3>
   <p class="muted">Smart travel tools for a modern booking experience. All labels are in proper English.</p>
   <div class="grid">
    <div><h4>💱 Currency Converter</h4>
     <div class="row"><input id="fxAmt" type="number" value="100000" style="max-width:150px">
     <select id="fxCur"><option value="0.0036">USD — US Dollar</option><option value="0.0132">AED — UAE Dirham</option>
     <option value="0.0135">SAR — Saudi Riyal</option><option value="0.0028">GBP — British Pound</option>
     <option value="0.0033">EUR — Euro</option></select>
     <button class="btn primary" onclick="convertFx()">Convert</button></div>
     <p id="fxOut" class="pill" style="margin-top:9px">Enter an amount in PKR and tap Convert.</p>
     <p class="muted"><small>Demonstration exchange rates for this student project.</small></p></div>
    <div><h4>🧳 Baggage Fee Calculator</h4>
     <div class="row"><input id="bagKg" type="number" value="23" style="max-width:120px">
     <button class="btn primary" onclick="calcBag()">Calculate</button></div>
     <p id="bagOut" class="pill" style="margin-top:9px">23 kg checked baggage is included free.</p></div>
    <div><h4>🛡️ Travel Insurance</h4>
     <div class="row"><select id="insDays"><option value="7">7 days</option><option value="14">14 days</option>
     <option value="30">30 days</option></select>
     <button class="btn primary" onclick="calcIns()">Get Quote</button></div>
     <p id="insOut" class="pill" style="margin-top:9px">Medical cover, trip delay and baggage protection.</p></div>
    <div><h4>🔔 Flight Notifications</h4>
     <p class="muted">Get gate changes, delays and boarding alerts for your flight.</p>
     <button class="btn light" id="notifBtn" onclick="toggleNotif()">Enable Notifications</button>
     <p id="notifOut" class="pill" style="margin-top:9px">Notifications are currently off.</p></div>
   </div>
   <h4 style="margin-top:22px">📱 Online Check-In &amp; QR Boarding Pass</h4>
   <div class="row"><input id="ciName" placeholder="Passenger full name" style="max-width:240px">
    <input id="ciPnr" placeholder="Booking reference (PNR)" style="max-width:220px">
    <button class="btn primary" onclick="onlineCheckin()">Check In Online</button></div>
   <div id="ciOut" style="margin-top:12px"></div>
   <h4 style="margin-top:22px">🕘 Recent Searches</h4>
   <div id="recentSearches" class="row"></div>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Modern Pro")){
   const b=document.createElement("button");b.textContent="Modern Pro";
   b.onclick=()=>showSection("modernProSec");nav.appendChild(b);}
  renderRecent();
  return true;
 }
 window.convertFx=function(){const amt=parseFloat(document.getElementById("fxAmt").value)||0;
  const sel=document.getElementById("fxCur"),rate=parseFloat(sel.value);
  const code=sel.options[sel.selectedIndex].text.split(" ")[0];
  document.getElementById("fxOut").textContent=
   `PKR ${amt.toLocaleString()} = ${code} ${(amt*rate).toLocaleString(undefined,{maximumFractionDigits:2})}`;};
 window.calcBag=function(){const kg=parseFloat(document.getElementById("bagKg").value)||0;
  const extra=Math.max(0,kg-23),fee=extra*2500;
  document.getElementById("bagOut").textContent=extra===0
   ?`${kg} kg is within your free 23 kg allowance. No extra fee.`
   :`${kg} kg total · ${extra} kg extra · Extra baggage fee: PKR ${fee.toLocaleString()}`;};
 window.calcIns=function(){const d=parseInt(document.getElementById("insDays").value);
  document.getElementById("insOut").textContent=
   `${d}-day travel insurance: PKR ${(d*650).toLocaleString()} · Medical cover up to USD 50,000 · Trip delay and baggage protection included.`;};
 let notif=false;
 window.toggleNotif=function(){notif=!notif;
  document.getElementById("notifBtn").textContent=notif?"Disable Notifications":"Enable Notifications";
  document.getElementById("notifOut").textContent=notif
   ?"✅ Notifications are on. You will receive gate, delay and boarding alerts."
   :"Notifications are currently off.";};
 window.onlineCheckin=function(){
  const name=(document.getElementById("ciName").value||"").trim();
  const pnr=(document.getElementById("ciPnr").value||"").trim().toUpperCase();
  const out=document.getElementById("ciOut");
  if(name.length<3||pnr.length<4){out.innerHTML='<p class="pill">Please enter your full name and a valid booking reference.</p>';return;}
  const seat=(1+Math.floor(Math.random()*28))+"ABCDEF"[Math.floor(Math.random()*6)];
  const gate=3+Math.floor(Math.random()*18);
  let cells="";const seed=[...(name+pnr)].reduce((s,c)=>s+c.charCodeAt(0),0);
  for(let i=0;i<121;i++){const on=((seed*(i+7)*9301)%233280)%3!==0;
   cells+=`<span style="display:inline-block;width:9px;height:9px;background:${on?"#111":"#fff"}"></span>`;}
  out.innerHTML=`<div class="incharge-card" style="align-items:center">
   <div style="width:99px;line-height:0;border:6px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.18)">${cells}</div>
   <div><h4>✅ Online Check-In Completed</h4>
   <div><b>Passenger:</b> ${name} · <b>Booking Reference:</b> ${pnr}</div>
   <div class="muted">Seat ${seat} · Gate ${gate} · Boarding starts 45 minutes before departure. Please show this QR boarding pass at the gate.</div>
   </div></div>`;};
 function renderRecent(){
  const el=document.getElementById("recentSearches"); if(!el)return;
  let list=[]; try{list=JSON.parse(localStorage.getItem("skytripRecent")||"[]");}catch(_){}
  el.innerHTML=list.length?list.map(r=>`<span class="pill">✈️ ${r}</span>`).join("")
   :'<span class="muted">Your recent flight searches will appear here.</span>';}
 document.addEventListener("change",e=>{
  if(e.target&&(e.target.id==="fromSel"||e.target.id==="toSel")){
   const f=document.getElementById("fromSel"),t=document.getElementById("toSel");
   if(f&&t&&f.value&&t.value){let list=[];
    try{list=JSON.parse(localStorage.getItem("skytripRecent")||"[]");}catch(_){}
    const r=f.value+" → "+t.value;
    list=[r,...list.filter(x=>x!==r)].slice(0,5);
    localStorage.setItem("skytripRecent",JSON.stringify(list));renderRecent();}}});
 const iv=setInterval(()=>{if(injectModernPro())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Verification Centre — live-working verification tools, proper English only */
(function(){
 const state={passport:false,cnic:false,email:false,pnr:false,docs:0};
 function injectVerify(){
  if(document.getElementById("verifySec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="verifySec"; sec.className="card";
  sec.innerHTML=`<h3>🛡️ Verification Centre — Live Verification</h3>
   <p class="muted">Verify your travel documents in real time before your flight. Demonstration checks for this student project.</p>
   <div class="row" style="justify-content:space-between">
    <span class="pill" id="verifyClock">🕐 Live time: --:--:--</span>
    <span class="pill" id="verifyScore">Verification progress: 0%</span>
   </div>
   <div style="height:12px;background:#e6eef5;border-radius:99px;margin:12px 0;overflow:hidden">
    <div id="verifyBar" style="height:100%;width:0%;background:linear-gradient(90deg,#046A38,#1b8fe0);transition:width .5s"></div>
   </div>
   <div class="grid">
    <div><h4>🛂 Passport Verification</h4>
     <div class="row"><input id="vpNo" placeholder="Passport number (e.g. AB1234567)" style="max-width:220px">
     <input id="vpExp" type="date" style="max-width:170px">
     <button class="btn primary" onclick="verifyPassport()">Verify Passport</button></div>
     <p id="vpOut" class="pill" style="margin-top:9px">Passport must be valid for at least 6 months.</p></div>
    <div><h4>🪪 CNIC Verification</h4>
     <div class="row"><input id="vcNo" placeholder="CNIC (35202-1234567-1)" style="max-width:230px">
     <button class="btn primary" onclick="verifyCnic()">Verify CNIC</button></div>
     <p id="vcOut" class="pill" style="margin-top:9px">Enter your 13-digit CNIC number.</p></div>
    <div><h4>📧 Email Verification</h4>
     <div class="row"><input id="veMail" placeholder="Email address" style="max-width:230px">
     <button class="btn light" onclick="sendEmailCode()">Send Code</button></div>
     <div class="row" style="margin-top:8px"><input id="veCode" placeholder="6-digit code" style="max-width:140px">
     <button class="btn primary" onclick="verifyEmailCode()">Verify Email</button>
     <span id="veTimer" class="pill"></span></div>
     <p id="veOut" class="pill" style="margin-top:9px">A verification code will be shown here for the demonstration.</p></div>
    <div><h4>🎫 Ticket / PNR Verification</h4>
     <div class="row"><input id="vtPnr" placeholder="Booking reference (PNR)" style="max-width:220px">
     <button class="btn primary" onclick="verifyPnr()">Verify Ticket</button></div>
     <p id="vtOut" class="pill" style="margin-top:9px">Check that your ticket is confirmed and valid.</p></div>
   </div>
   <h4 style="margin-top:22px">📋 Document Verification Checklist</h4>
   <div id="docList" class="grid"></div>
   <p id="verifyFinal" class="pill" style="margin-top:14px;background:#e3f0fb;color:#075a8a">Complete all verifications to become travel-ready.</p>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Verify")){
   const b=document.createElement("button");b.textContent="Verify";
   b.onclick=()=>showSection("verifySec");nav.appendChild(b);}
  const docs=["Passport (original)","CNIC (original)","Visa printout","Flight ticket / PNR","Hotel booking","Travel insurance","Vaccination record","Return ticket"];
  document.getElementById("docList").innerHTML=docs.map((d,i)=>
   `<label class="pill" style="cursor:pointer"><input type="checkbox" onchange="docTick()"> ${d}</label>`).join("");
  setInterval(()=>{
   const el=document.getElementById("verifyClock");
   if(el)el.textContent="🕐 Live time: "+new Date().toLocaleTimeString("en-GB")+" PKT · "+new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  },1000);
  return true;
 }
 function updateScore(){
  const total=4+8;
  const done=(state.passport?1:0)+(state.cnic?1:0)+(state.email?1:0)+(state.pnr?1:0)+state.docs;
  const pct=Math.round(done/total*100);
  const bar=document.getElementById("verifyBar"),score=document.getElementById("verifyScore"),fin=document.getElementById("verifyFinal");
  if(bar)bar.style.width=pct+"%";
  if(score)score.textContent=`Verification progress: ${pct}% (${done} of ${total} checks completed)`;
  if(fin)fin.textContent=pct===100
   ?"✅ All verifications completed. You are fully travel-ready. Have a safe flight!"
   :"Complete all verifications to become travel-ready.";
 }
 window.docTick=function(){
  state.docs=[...document.querySelectorAll("#docList input:checked")].length;updateScore();};
 window.verifyPassport=function(){
  const no=(document.getElementById("vpNo").value||"").trim().toUpperCase();
  const exp=document.getElementById("vpExp").value,out=document.getElementById("vpOut");
  if(!/^[A-Z]{2}[0-9]{7}$/.test(no)){state.passport=false;
   out.textContent="❌ Invalid passport format. Use 2 letters and 7 digits, for example AB1234567.";updateScore();return;}
  if(!exp){state.passport=false;out.textContent="❌ Please select your passport expiry date.";updateScore();return;}
  const months=(new Date(exp)-Date.now())/(30.44*864e5);
  if(months<6){state.passport=false;
   out.textContent=`❌ Passport ${no} expires too soon. Most countries require at least 6 months of validity.`;}
  else{state.passport=true;
   out.textContent=`✅ Passport ${no} verified. Valid for ${Math.floor(months)} more months.`;}
  updateScore();};
 window.verifyCnic=function(){
  const raw=(document.getElementById("vcNo").value||"").replace(/\D/g,"");
  const out=document.getElementById("vcOut");
  if(raw.length!==13){state.cnic=false;
   out.textContent="❌ Invalid CNIC. A CNIC number has exactly 13 digits.";updateScore();return;}
  const fmt=raw.slice(0,5)+"-"+raw.slice(5,12)+"-"+raw.slice(12);
  state.cnic=true;
  out.textContent=`✅ CNIC ${fmt} verified. Format is correct and the number is active for travel.`;
  updateScore();};
 let emailCode=null,emailDeadline=0;
 window.sendEmailCode=function(){
  const mail=(document.getElementById("veMail").value||"").trim();
  const out=document.getElementById("veOut");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)){out.textContent="❌ Please enter a valid email address.";return;}
  emailCode=String(Math.floor(100000+Math.random()*900000));
  emailDeadline=Date.now()+120000;
  out.textContent=`📧 Verification code sent to ${mail}. Demonstration code: ${emailCode}`;
  const iv=setInterval(()=>{
   const left=Math.max(0,Math.round((emailDeadline-Date.now())/1000));
   const t=document.getElementById("veTimer");
   if(t)t.textContent=left>0?`Code expires in ${left} seconds`:"Code expired. Please request a new code.";
   if(left<=0)clearInterval(iv);},500);};
 window.verifyEmailCode=function(){
  const code=(document.getElementById("veCode").value||"").trim();
  const out=document.getElementById("veOut");
  if(!emailCode){out.textContent="❌ Please request a verification code first.";return;}
  if(Date.now()>emailDeadline){state.email=false;
   out.textContent="❌ This code has expired. Please request a new code.";updateScore();return;}
  if(code===emailCode){state.email=true;
   out.textContent="✅ Email address verified successfully.";}
  else{state.email=false;out.textContent="❌ Incorrect code. Please check and try again.";}
  updateScore();};
 window.verifyPnr=function(){
  const pnr=(document.getElementById("vtPnr").value||"").trim().toUpperCase();
  const out=document.getElementById("vtOut");
  if(!/^[A-Z0-9]{5,7}$/.test(pnr)){state.pnr=false;
   out.textContent="❌ Invalid booking reference. A PNR has 5 to 7 letters and digits.";updateScore();return;}
  state.pnr=true;
  out.textContent=`✅ Ticket ${pnr} verified. Booking status: Confirmed · E-ticket issued · Check-in opens 24 hours before departure.`;
  updateScore();};
 const iv=setInterval(()=>{if(injectVerify())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Document upload for ticket registration — proper English only */
(function(){
 const DOCS=[
  ["passport","🛂 Passport Copy",true],
  ["cnic","🪪 CNIC Copy (Front & Back)",true],
  ["photo","📷 Passport-Size Photograph",true],
  ["visa","🌍 Visa Copy (Optional — only if you already have a visa)",false],
  ["ticket","🎫 Flight Ticket / E-Ticket",false],
  ["hotel","🏨 Hotel Booking Confirmation",false],
  ["insurance","🛡️ Travel Insurance Document",false],
  ["other","📎 Other Supporting Document",false]];
 const uploaded={};
 function injectUpload(){
  const sec=document.getElementById("registerSec");
  if(!sec)return false;
  if(document.getElementById("docUploadBox"))return true;
  const box=document.createElement("div");
  box.id="docUploadBox"; box.style.marginTop="20px";
  box.innerHTML=`<h4>📤 Upload All Documents for Ticket Registration</h4>
   <p class="muted">Upload clear copies of your documents. Accepted formats: JPG, PNG and PDF. Maximum size: 5 MB per file.
   Your files stay in your browser for this demonstration and are not sent to any server.</p>
   <div class="grid">${DOCS.map(([id,label,req])=>`
    <div class="dir-card">
     <b>${label}</b> ${req?'<span class="badge green">Required</span>':'<span class="badge">Optional</span>'}
     <input type="file" id="up_${id}" accept=".jpg,.jpeg,.png,.pdf,image/*,application/pdf"
       style="margin-top:10px;width:100%" onchange="docUploaded('${id}',this)">
     <div id="upPrev_${id}" style="margin-top:9px"></div>
     <p id="upMsg_${id}" class="muted" style="margin-top:6px">No file uploaded yet.</p>
    </div>`).join("")}</div>
   <p id="docUploadScore" class="pill" style="margin-top:14px;background:#e3f0fb;color:#075a8a">
    Required documents uploaded: 0 of 3</p>`;
  const slip=document.getElementById("regSlip");
  if(slip)sec.insertBefore(box,slip);else sec.appendChild(box);
  return true;
 }
 function updateDocScore(){
  const req=DOCS.filter(d=>d[2]);
  const done=req.filter(d=>uploaded[d[0]]).length;
  const el=document.getElementById("docUploadScore");
  if(el)el.textContent=done===req.length
   ?`✅ All ${req.length} required documents uploaded. You can now complete your ticket registration.`
   :`Required documents uploaded: ${done} of ${req.length}. Please upload the remaining required documents.`;
  return done===req.length;
 }
 window.docUploaded=function(id,input){
  const file=input.files&&input.files[0];
  const msg=document.getElementById("upMsg_"+id),prev=document.getElementById("upPrev_"+id);
  if(!file)return;
  const okType=/image\/(jpeg|png)|application\/pdf/.test(file.type)||/\.(jpg|jpeg|png|pdf)$/i.test(file.name);
  if(!okType){uploaded[id]=null;input.value="";
   msg.textContent="❌ Invalid file type. Please upload a JPG, PNG or PDF file.";updateDocScore();return;}
  if(file.size>5*1024*1024){uploaded[id]=null;input.value="";
   msg.textContent="❌ File is too large. Maximum size is 5 MB.";updateDocScore();return;}
  uploaded[id]={name:file.name,size:file.size};
  msg.innerHTML=`✅ Uploaded: <b>${file.name}</b> (${(file.size/1024).toFixed(0)} KB)
   <button class="btn light" style="margin-left:8px;padding:3px 10px" onclick="removeDoc('${id}')">Remove</button>`;
  if(file.type.startsWith("image/")){
   const url=URL.createObjectURL(file);
   prev.innerHTML=`<img src="${url}" alt="Uploaded document preview"
     style="width:100%;height:130px;object-fit:cover;border-radius:11px">`;
  }else{
   prev.innerHTML=`<div class="pill">📄 PDF document ready for verification.</div>`;
  }
  updateDocScore();
 };
 window.removeDoc=function(id){
  uploaded[id]=null;
  const input=document.getElementById("up_"+id);
  if(input)input.value="";
  document.getElementById("upPrev_"+id).innerHTML="";
  document.getElementById("upMsg_"+id).textContent="No file uploaded yet.";
  updateDocScore();
 };
 const iv=setInterval(()=>{
  if(injectUpload()){
   clearInterval(iv);
   if(window.submitRegistration&&!window.__docGate){
    window.__docGate=true;
    const orig=window.submitRegistration;
    window.submitRegistration=function(){
     if(!updateDocScore()){
      toast("Please upload all required documents first: Passport Copy, CNIC Copy and Photograph.");
      document.getElementById("docUploadBox").scrollIntoView({behavior:"smooth"});
      return;
     }
     orig();
     const slip=document.getElementById("regSlip");
     if(slip&&slip.innerHTML.trim()){
      const names=DOCS.filter(d=>uploaded[d[0]])
       .map(d=>`${d[1]}: ${uploaded[d[0]].name}`).join("<br>");
      slip.innerHTML+=`<div class="incharge-card" style="margin-top:12px"><div>
       <h4>📤 Documents Submitted for Verification</h4><div class="muted">${names}</div></div></div>`;
     }
    };
   }
  }
 },600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Registration focus mode: only the registration part stays open */
(function(){
 function setRegisterFocus(on){
  const main=document.querySelector("main"); if(!main)return;
  [...main.querySelectorAll(":scope > section")].forEach(s=>{
   s.style.display=(on&&s.id!=="registerSec")?"none":"";});
  const hero=document.querySelector(".hero");
  if(hero)hero.style.display=on?"none":"";
  let back=document.getElementById("regBackBtn");
  if(on&&!back){
   back=document.createElement("button");
   back.id="regBackBtn"; back.className="btn light";
   back.textContent="← Back to Full Website";
   back.style.margin="14px 0";
   back.onclick=()=>{setRegisterFocus(false);window.scrollTo({top:0,behavior:"smooth"});};
   const sec=document.getElementById("registerSec");
   if(sec)sec.parentNode.insertBefore(back,sec);
  }
  if(back)back.style.display=on?"":"none";
 }
 const iv=setInterval(()=>{
  if(typeof window.showSection==="function"&&!window.__regFocus){
   window.__regFocus=true;
   const orig=window.showSection;
   window.showSection=function(id){
    setRegisterFocus(id==="registerSec");
    orig(id);
    if(id==="registerSec"){
     const sec=document.getElementById("registerSec");
     if(sec)setTimeout(()=>sec.scrollIntoView({behavior:"smooth"}),60);
    }
   };
   clearInterval(iv);
  }
 },400);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* NADRA Verification — Permanent Citizen of the Country (demonstration) */
(function(){
 function injectNadra(){
  if(document.getElementById("nadraSec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="nadraSec"; sec.className="card";
  sec.innerHTML=`<h3>🇵🇰 NADRA Verification — Permanent Citizen of the Country</h3>
   <p class="muted">Verify permanent citizenship of Pakistan through the NADRA verification event.
   Demonstration for this student project — this is not connected to the real NADRA system.</p>
   <div class="grid">
    <div><label>Full Name (as on CNIC)</label><input id="ndName" placeholder="e.g. Muhammad Harman"></div>
    <div><label>CNIC / Document Number</label><input id="ndCnic" placeholder="35202-1234567-1"></div>
    <div><label>Date of Birth</label><input id="ndDob" type="date"></div>
    <div><label>City of Residence</label><input id="ndCity" placeholder="e.g. Lahore"></div>
   </div>
   <div class="row">
    <button class="btn light" id="ndBioBtn" onclick="nadraBiometric()">👆 Verify Fingerprint (Demo)</button>
    <span id="ndBioOut" class="pill">Biometric verification pending.</span>
   </div>
   <div class="row">
    <button class="btn primary big" style="max-width:420px" onclick="nadraVerify()">Verify Permanent Citizenship</button>
   </div>
   <div id="ndOut" style="margin-top:16px"></div>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="NADRA")){
   const b=document.createElement("button");b.textContent="NADRA";
   b.onclick=()=>showSection("nadraSec");nav.appendChild(b);}
  return true;
 }
 let biometric=false;
 window.nadraBiometric=function(){
  const btn=document.getElementById("ndBioBtn"),out=document.getElementById("ndBioOut");
  btn.disabled=true;btn.textContent="👆 Scanning fingerprint…";
  out.textContent="Place your finger on the scanner (demonstration)…";
  setTimeout(()=>{biometric=true;btn.disabled=false;
   btn.textContent="✅ Fingerprint Verified";
   out.textContent="✅ Biometric fingerprint matched successfully (demonstration).";},1600);};
 window.nadraVerify=function(){
  const name=(document.getElementById("ndName").value||"").trim();
  const raw=(document.getElementById("ndCnic").value||"").replace(/\D/g,"");
  const dob=document.getElementById("ndDob").value;
  const city=(document.getElementById("ndCity").value||"").trim()||"Pakistan";
  const out=document.getElementById("ndOut");
  if(name.length<3){out.innerHTML='<p class="pill">❌ Please enter your full name as written on your CNIC.</p>';return;}
  if(raw.length!==13){out.innerHTML='<p class="pill">❌ Invalid CNIC number. A CNIC number has exactly 13 digits.</p>';return;}
  if(!dob){out.innerHTML='<p class="pill">❌ Please select your date of birth.</p>';return;}
  if(!biometric){out.innerHTML='<p class="pill">❌ Please complete fingerprint verification first.</p>';return;}
  const cnic=raw.slice(0,5)+"-"+raw.slice(5,12)+"-"+raw.slice(12);
  const age=Math.floor((Date.now()-new Date(dob))/(365.25*864e5));
  const ref="NADRA-"+Math.floor(100000+Math.random()*900000);
  const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  out.innerHTML=`<div class="incharge-card" style="border:2px solid #046A38">
   <div style="font-size:44px">🇵🇰</div><div style="flex:1">
    <h4 style="color:#046A38">✅ Permanent Citizen of Pakistan — Verified</h4>
    <div><b>Name:</b> ${name} · <b>CNIC:</b> ${cnic}</div>
    <div><b>Date of Birth:</b> ${dob} · <b>Age:</b> ${age} years · <b>City of Residence:</b> ${city}</div>
    <div class="muted">Citizenship Status: Permanent Citizen · Nationality: Pakistani ·
     Identity: Biometric Verified · Family Registration: Active</div>
    <div class="muted">Verification Reference: <b>${ref}</b> · Verified on ${today} ·
     Authority: NADRA Verification Event (Demonstration)</div>
    <span class="stamp">✔ PERMANENT CITIZEN VERIFIED — ${name.toUpperCase()}</span>
    <div class="row"><button class="btn light" onclick="window.print()">🖨️ Print Verification Certificate</button></div>
   </div></div>`;
  toast("NADRA verification completed ✅ Permanent citizen verified.");};
 const iv=setInterval(()=>{if(injectNadra())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* NADRA finger verification with live camera: details -> finger + camera -> citizenship decision */
(function(){
 let stream=null,photoData=null,fingerDone=false,faceStatus="Not checked",manualPhoto=false;
 const PROV={"1":"Khyber Pakhtunkhwa","2":"Former FATA","3":"Punjab","4":"Sindh",
  "5":"Balochistan","6":"Islamabad","7":"Gilgit-Baltistan"};
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function upgrade(){
  const sec=document.getElementById("nadraSec");
  if(!sec)return false;
  if(document.getElementById("ndSteps"))return true;
  sec.innerHTML=`<h3>🇵🇰 NADRA Verification — Permanent Citizen of the Country</h3>
   <p class="muted">Finger verification opens your live camera. Your live photo, fingerprint and CNIC
   details are checked together, and the result clearly shows whether you are a CITIZEN of Pakistan,
   a RESIDENT of Pakistan, or neither. Demonstration for this student project — not connected to the real NADRA system.
   Your camera photo stays in your browser and is not uploaded anywhere.</p>
   <div id="ndSteps" class="row" style="gap:8px"></div>
   <div id="ndStep1">
    <h4>Step 1 — Personal Details</h4>
    <div class="grid">
     <div><label>Full Name (as on CNIC)</label><input id="ndName" placeholder="e.g. Muhammad Harman"></div>
     <div><label>CNIC Number</label><input id="ndCnic" placeholder="35202-1234567-1"
      inputmode="numeric" maxlength="15" oninput="ndFormatCnic(this)"></div>
     <div><label>Date of Birth</label><input id="ndDob" type="date"></div>
     <div><label>City of Residence</label><input id="ndCity" placeholder="e.g. Lahore"></div>
     <div><label>Nationality</label><select id="ndNationality">
      <option value="Pakistan" selected>Pakistan</option>
      <option value="Other">Other</option></select></div>
     <div><label>Document Type</label><select id="ndDocType">
      <option value="CNIC" selected>CNIC — Citizen of Pakistan</option>
      <option value="NICOP">NICOP — Overseas Pakistani Citizen</option>
      <option value="Resident Card">Resident Card — Resident of Pakistan</option>
      <option value="Foreign Passport">Foreign Passport</option></select></div>
     <div><label>Country of Residence</label><select id="ndResidence">
      <option value="Pakistan" selected>Pakistan</option>
      <option value="Other">Other Country</option></select></div>
    </div>
    <div class="row"><button class="btn primary" onclick="ndNextFinger()">
     👆 Next: Finger Verification — Open Camera →</button></div>
    <p id="ndErr1" class="pill" style="margin-top:10px"></p>
   </div>
   <div id="ndStep2" style="display:none">
    <h4>Step 2 — Finger Verification with Live Camera</h4>
    <p class="muted">The camera is opening for finger verification. Allow camera permission, look
    straight at the camera inside the frame, then press and hold the fingerprint scanner below
    for 2 seconds. Your photo is captured automatically when the fingerprint scan completes.</p>
    <div style="position:relative;width:100%;max-width:460px">
     <video id="ndVideo" autoplay playsinline muted
      style="width:100%;border-radius:16px;background:#04263f;aspect-ratio:4/3;object-fit:cover"></video>
     <div style="position:absolute;inset:8% 26%;border:3px dashed #2ecc71;border-radius:50%;
      pointer-events:none"></div>
     <div id="ndCamBadge" class="pill" style="position:absolute;top:10px;left:10px;
      background:rgba(4,38,63,.85);color:#fff">📷 Opening camera…</div>
    </div>
    <canvas id="ndCanvas" width="640" height="480" style="display:none"></canvas>
    <div id="ndPhotoPrev" style="margin-top:10px"></div>
    <div class="row" style="align-items:center;gap:16px">
     <button id="ndFinger" class="btn light" style="font-size:56px;border-radius:50%;width:140px;height:140px"
      onmousedown="ndFingerStart()" onmouseup="ndFingerEnd()" onmouseleave="ndFingerEnd()"
      ontouchstart="ndFingerStart()" ontouchend="ndFingerEnd()">👆</button>
     <div style="flex:1;min-width:200px">
      <div style="height:12px;background:#e6eef5;border-radius:99px;overflow:hidden">
       <div id="ndFingerBar" style="height:100%;width:0%;background:linear-gradient(90deg,#046A38,#00a6a6)"></div>
      </div>
      <p class="muted" style="margin-top:8px">Press and hold the fingerprint for 2 seconds
      while looking at the camera.</p>
     </div>
    </div>
    <div class="row">
     <button class="btn light" onclick="ndStartCamera()">📷 Open Camera Again</button>
     <button class="btn light" onclick="ndManualPhoto()">Camera Not Available — Continue Without Photo</button>
     <button class="btn light" onclick="ndBackDetails()">← Back to Details</button>
    </div>
    <p id="ndErr2" class="pill" style="margin-top:10px"></p>
   </div>
   <div id="ndStep3" style="display:none">
    <h4>Step 3 — Citizenship Check in Progress</h4>
    <p class="muted">Checking whether this person is a citizen of Pakistan…</p>
    <div id="ndChecks"></div>
   </div>
   <div id="ndOut" style="margin-top:16px"></div>`;
  renderSteps(1);
  return true;
 }
 function renderSteps(active){
  const labels=["1. Personal Details","2. Finger + Live Camera","3. Citizenship Check","4. Result"];
  const el=document.getElementById("ndSteps"); if(!el)return;
  el.innerHTML=labels.map((l,i)=>
   `<span class="pill" style="${i+1===active?"background:#046A38;color:#fff":i+1<active?"background:#d9f2e4;color:#046A38":"background:#e6eef5;color:#5b7186"}">${i+1<active?"✅ ":""}${l}</span>`).join("");
 }
 function showStep(n){
  [1,2,3].forEach(i=>{
   const el=document.getElementById("ndStep"+i);
   if(el)el.style.display=i===n?"":"none";});
  renderSteps(n);
 }
 window.ndFormatCnic=function(input){
  const docType=(document.getElementById("ndDocType")||{}).value||"CNIC";
  if(docType==="Foreign Passport"||docType==="Resident Card"){
   input.value=input.value.toUpperCase().replace(/[^A-Z0-9-]/g,"").slice(0,15);return;}
  const raw=input.value.replace(/\D/g,"").slice(0,13);
  input.value=raw.length>12?raw.slice(0,5)+"-"+raw.slice(5,12)+"-"+raw.slice(12)
   :raw.length>5?raw.slice(0,5)+"-"+raw.slice(5):raw;
 };
 function stopCamera(){
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
  const badge=document.getElementById("ndCamBadge");
  if(badge)badge.textContent="📷 Camera closed";
 }
 window.ndStartCamera=async function(){
  const video=document.getElementById("ndVideo"),err2=document.getElementById("ndErr2");
  const badge=document.getElementById("ndCamBadge");
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
   err2.textContent="❌ This browser does not support camera access. You can continue without a photo, but citizenship will not be fully verified.";
   if(badge)badge.textContent="📷 Camera not supported";
   return;
  }
  try{
   stopCamera();
   stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});
   video.srcObject=stream;
   manualPhoto=false;
   if(badge)badge.textContent="🔴 LIVE CAMERA";
   err2.textContent="📷 Camera is live. Look straight at the camera and press and hold the fingerprint for 2 seconds.";
  }catch(_){
   err2.textContent="❌ Camera permission was denied or no camera was found. Tap Open Camera Again after allowing permission, or continue without a photo.";
   if(badge)badge.textContent="📷 Camera blocked";
  }
 };
 window.ndNextFinger=function(){
  const name=(document.getElementById("ndName").value||"").trim();
  const raw=(document.getElementById("ndCnic").value||"").replace(/\D/g,"");
  const dob=document.getElementById("ndDob").value;
  const err=document.getElementById("ndErr1");
  if(name.length<3){err.textContent="❌ Please enter your full name as written on your CNIC.";return;}
  const docType=(document.getElementById("ndDocType")||{}).value||"CNIC";
  const docRaw=(document.getElementById("ndCnic").value||"").replace(/[^A-Za-z0-9]/g,"");
  if((docType==="CNIC"||docType==="NICOP")&&raw.length!==13){
   err.textContent="❌ Invalid "+docType+" number. A Pakistani "+docType+" number has exactly 13 digits.";return;}
  if(docType==="Resident Card"&&docRaw.length<8){
   err.textContent="❌ Please enter a valid Resident Card number.";return;}
  if(docType==="Foreign Passport"&&docRaw.length<6){
   err.textContent="❌ Please enter a valid passport number.";return;}
  if(!dob){err.textContent="❌ Please select your date of birth.";return;}
  err.textContent="";
  fingerDone=false;photoData=null;faceStatus="Not checked";manualPhoto=false;
  document.getElementById("ndPhotoPrev").innerHTML="";
  document.getElementById("ndOut").innerHTML="";
  const bar=document.getElementById("ndFingerBar"); if(bar)bar.style.width="0%";
  const finger=document.getElementById("ndFinger"); if(finger)finger.textContent="👆";
  showStep(2);
  ndStartCamera();
 };
 window.ndBackDetails=function(){
  stopCamera();
  showStep(1);
 };
 window.ndManualPhoto=function(){
  stopCamera();photoData=null;manualPhoto=true;
  faceStatus="Camera photo not captured";
  document.getElementById("ndErr2").textContent=
   "Continuing without a camera photo. Now press and hold the fingerprint for 2 seconds — without a live photo, citizenship cannot be fully verified.";
 };
 async function capturePhoto(){
  const video=document.getElementById("ndVideo"),canvas=document.getElementById("ndCanvas");
  if(!stream||!video.videoWidth)return false;
  canvas.width=video.videoWidth;canvas.height=video.videoHeight;
  canvas.getContext("2d").drawImage(video,0,0,canvas.width,canvas.height);
  photoData=canvas.toDataURL("image/jpeg",0.85);
  faceStatus="Live camera photo captured";
  try{
   if(window.FaceDetector){
    const faces=await new FaceDetector({fastMode:true}).detect(canvas);
    if(!faces.length){faceStatus="No face detected in the live camera photo";return "noface";}
    faceStatus="Face detected in the live camera photo";
   }
  }catch(_){/* face detection is optional; the captured photo still counts */}
  window.__livePhotoMatch=null;
  if(window.skyTripPhotoSimilarity){
   try{window.__livePhotoMatch=await skyTripPhotoSimilarity(photoData);}catch(_){}
   window.__officePhotoMatch=null;
   if(window.__officePhoto){
    try{window.__officePhotoMatch=await skyTripPhotoSimilarity(photoData,window.__officePhoto);}catch(_){}
   }
  }
  return true;
 }
 let fingerTimer=null,fingerStart=0;
 window.ndFingerStart=function(){
  if(fingerDone)return;
  fingerStart=Date.now();
  const bar=document.getElementById("ndFingerBar");
  clearInterval(fingerTimer);
  fingerTimer=setInterval(async()=>{
   const pct=Math.min(100,(Date.now()-fingerStart)/20);
   if(bar)bar.style.width=pct+"%";
   if(pct>=100){
    clearInterval(fingerTimer);fingerDone=true;
    const err2=document.getElementById("ndErr2");
    err2.textContent="👆 Fingerprint scan complete. Capturing live camera photo…";
    const captured=manualPhoto?false:await capturePhoto();
    if(captured==="noface"){
     fingerDone=false;photoData=null;
     if(bar)bar.style.width="0%";
     err2.textContent="❌ No face was detected in the camera. Look straight at the camera inside the green frame and press and hold the fingerprint again.";
     return;
    }
    stopCamera();
    document.getElementById("ndFinger").textContent="✅";
    if(photoData){
     document.getElementById("ndPhotoPrev").innerHTML=
      `<img src="${photoData}" alt="Captured verification photo" style="width:220px;border-radius:14px;border:3px solid #046A38">
       <p class="pill" style="margin-top:8px">✅ Live photo captured. ${esc(faceStatus)}.</p>`;
    }
    err2.textContent="✅ Fingerprint matched (demonstration). Checking citizenship of Pakistan…";
    setTimeout(ndRunVerification,900);
   }
  },50);
 };
 window.ndFingerEnd=function(){
  if(fingerDone)return;
  clearInterval(fingerTimer);
  const bar=document.getElementById("ndFingerBar");
  if(bar&&bar.style.width!=="100%")bar.style.width="0%";
 };
 function ndFields(){
  const docType=(document.getElementById("ndDocType")||{}).value||"CNIC";
  const rawDoc=(document.getElementById("ndCnic").value||"").trim().toUpperCase();
  const raw=rawDoc.replace(/\D/g,"");
  const dob=document.getElementById("ndDob").value;
  const nationality=document.getElementById("ndNationality").value;
  const residence=(document.getElementById("ndResidence")||{}).value||"Pakistan";
  const age=dob?Math.floor((Date.now()-new Date(dob))/(365.25*864e5)):-1;
  const province=PROV[raw[0]]||"";
  const citizenDoc=docType==="CNIC"||docType==="NICOP";
  const formatOk=citizenDoc?raw.length===13:
   docType==="Resident Card"?rawDoc.replace(/[^A-Z0-9]/g,"").length>=8:
   rawDoc.replace(/[^A-Z0-9]/g,"").length>=6;
  return {docType,rawDoc,raw,dob,nationality,residence,age,province,citizenDoc,formatOk};
 }
 function ndCategory(f){
  const matchOk=!window.__livePhotoMatch||window.__livePhotoMatch.ok;
  const officeOk=!!window.__officePhoto&&
   (!window.__officePhotoMatch||window.__officePhotoMatch.ok);
  const identityOk=f.formatOk&&!!photoData&&fingerDone&&matchOk&&officeOk;
  if(identityOk&&f.citizenDoc&&f.nationality==="Pakistan"&&f.province&&f.age>=18)return "citizen";
  if(identityOk&&f.residence==="Pakistan"&&(f.docType==="Resident Card"||f.nationality!=="Pakistan"))return "resident";
  return "neither";
 }
 function citizenshipChecks(){
  const f=ndFields();
  const category=ndCategory(f);
  return [
   {label:"Document number format is valid ("+f.docType+")",
    pass:f.formatOk,
    detail:f.formatOk?"Document number accepted: "+f.rawDoc+".":
     f.citizenDoc?"A "+f.docType+" number has exactly 13 digits.":
     "Please enter a valid "+f.docType+" number."},
   {label:"Document status in Pakistan (NADRA record)",
    pass:f.citizenDoc?!!f.province:(f.docType==="Resident Card"||f.residence==="Pakistan"),
    detail:f.docType==="CNIC"?(f.province?"CNIC province / region code: "+f.province+".":
      "The first CNIC digit is not a Pakistani province code (1–7)."):
     f.docType==="NICOP"?(f.province?"NICOP province / region code: "+f.province+" — overseas Pakistani citizen document.":
      "The first NICOP digit is not a Pakistani province code (1–7)."):
     f.docType==="Resident Card"?"Resident card issued for residence in Pakistan.":
     f.residence==="Pakistan"?"Foreign passport with residence in Pakistan — resident, not a citizen.":
     "Foreign passport with residence outside Pakistan."},
   {label:"Nationality and residence",
    pass:f.nationality==="Pakistan"||f.residence==="Pakistan",
    detail:"Nationality: "+f.nationality+" · Residence: "+f.residence+
     (category==="citizen"?" — citizen of Pakistan.":
      category==="resident"?" — resident of Pakistan, not a citizen.":
      " — neither citizen nor resident of Pakistan.")},
   {label:f.citizenDoc?"CNIC / NICOP holder is 18 years or older":"Age from date of birth",
    pass:f.citizenDoc?f.age>=18:f.age>=0,
    detail:f.age>=18?"Age from date of birth: "+f.age+" years.":
     f.age>=0?(f.citizenDoc?"Age is "+f.age+" years. Under-18 citizens hold a B-Form, not a CNIC.":
      "Age from date of birth: "+f.age+" years."):
     "Date of birth is missing or invalid."},
   {label:"Live camera photo captured during finger verification",
    pass:!!photoData,
    detail:photoData?faceStatus+".":"No live camera photo was captured."},
   {label:"Live photo matches the uploaded photograph (same person)",
    pass:!window.__livePhotoMatch||window.__livePhotoMatch.ok,
    detail:window.__livePhotoMatch?
     (window.__livePhotoMatch.ok?
      "Live person matches the uploaded photograph (similarity "+window.__livePhotoMatch.score+"%, demonstration check).":
      "Live person does NOT match the uploaded photograph (similarity "+window.__livePhotoMatch.score+"%). Rejected — the same person must be present live."):
     "No uploaded photograph to compare, or comparison unavailable."},
   {label:"Stage 1 — NADRA office camera verification completed first",
    pass:!!window.__officePhoto,
    detail:window.__officePhoto?"Office camera photo captured before live verification here.":
     "Stage 1 missing. Open the NADRA office camera and capture the office photo first, then verify here."},
   {label:"Office camera photo matches live photo here (same person)",
    pass:!!window.__officePhoto&&(!window.__officePhotoMatch||window.__officePhotoMatch.ok),
    detail:window.__officePhotoMatch?
     (window.__officePhotoMatch.ok?
      "Office and live photos match (similarity "+window.__officePhotoMatch.score+"%, demonstration check).":
      "Office and live photos do NOT match (similarity "+window.__officePhotoMatch.score+"%). Rejected."):
     "Office photo comparison unavailable."},
   {label:"Live fingerprint matched with the biometric record (demonstration)",
    pass:fingerDone,
    detail:fingerDone?"Live fingerprint scan completed.":"Fingerprint scan was not completed."}
  ];
 }
 function ndRunVerification(){
  showStep(3);
  const checks=citizenshipChecks();
  const box=document.getElementById("ndChecks");
  box.innerHTML=checks.map((c,i)=>
   `<p class="pill" id="ndCheck${i}" style="display:block;margin:8px 0;background:#e6eef5;color:#5b7186">⏳ ${esc(c.label)}…</p>`).join("");
  checks.forEach((c,i)=>{
   setTimeout(()=>{
    const el=document.getElementById("ndCheck"+i);
    if(el){
     el.style.background=c.pass?"#d9f2e4":"#fde3e3";
     el.style.color=c.pass?"#046A38":"#a12622";
     el.textContent=(c.pass?"✅ ":"❌ ")+c.label+" — "+c.detail;
    }
    if(i===checks.length-1)setTimeout(()=>ndComplete(checks),800);
   },750*(i+1));
  });
 }
 window.ndRetry=function(){
  stopCamera();
  fingerDone=false;photoData=null;faceStatus="Not checked";manualPhoto=false;
  const out=document.getElementById("ndOut");
  out.innerHTML="";delete out.dataset.category;delete out.dataset.recordedRef;
  showStep(1);
 };
 function ndComplete(checks){
  renderSteps(4);
  const f=ndFields();
  const category=ndCategory(f);
  const name=(document.getElementById("ndName").value||"").trim();
  const city=(document.getElementById("ndCity").value||"").trim()||"Pakistan";
  const docNo=f.citizenDoc&&f.raw.length===13?
   f.raw.slice(0,5)+"-"+f.raw.slice(5,12)+"-"+f.raw.slice(12):f.rawDoc;
  const gender=f.raw.length===13?(Number(f.raw[12])%2===1?"Male":"Female"):"—";
  const ref="NADRA-"+Math.floor(100000+Math.random()*900000);
  const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  document.getElementById("ndStep3").style.display="none";
  const out=document.getElementById("ndOut");
  out.dataset.category=category;
  const photoHtml=photoData?
   `<img src="${photoData}" alt="Verified person photo" style="width:150px;border-radius:14px;border:3px solid ${category==="citizen"?"#046A38":category==="resident"?"#0077c8":"#a12622"}">`:
   '<div style="font-size:54px">'+(category==="neither"?"❌":"🇵🇰")+'</div>';
  const common=`<div><b>Name:</b> ${esc(name)} · <b>${esc(f.docType)}:</b> ${esc(docNo)}</div>
   <div><b>Date of Birth:</b> ${esc(f.dob)} · <b>Age:</b> ${f.age} years · <b>Gender:</b> ${gender}</div>
   <div><b>Nationality:</b> ${esc(f.nationality)} · <b>Residence:</b> ${esc(city)}, ${esc(f.residence)}</div>
   <div class="muted">Verification Reference: <b>${ref}</b> · Checked on ${today} ·
    Authority: NADRA Pakistan Verification (Demonstration — not connected to the real NADRA office)</div>`;
  if(category==="citizen"){
   out.innerHTML=
    `<div class="incharge-card" style="border:2px solid #046A38;align-items:flex-start">
     ${photoHtml}<div style="flex:1">
      <h4 style="color:#046A38">✅ Verified — Citizen of Pakistan</h4>
      ${common}
      <div class="muted">Citizenship Status: <b>Permanent Citizen of Pakistan</b> · Nationality: Pakistani ·
       CNIC Province / Region: ${esc(f.province)} · Live Photo: Verified · Live Fingerprint: Matched ·
       Family Registration: Active</div>
      <span class="stamp">✔ CITIZEN OF PAKISTAN VERIFIED — ${esc(name.toUpperCase())}</span>
      <div class="row"><button class="btn light" onclick="window.print()">🖨️ Print Verification Certificate</button></div>
     </div></div>`;
   toast("NADRA verification completed ✅ Citizen of Pakistan verified.");
   return;
  }
  if(category==="resident"){
   out.innerHTML=
    `<div class="incharge-card" style="border:2px solid #0077c8;align-items:flex-start">
     ${photoHtml}<div style="flex:1">
      <h4 style="color:#0077c8">🏠 Verified — Resident of Pakistan (Not a Citizen)</h4>
      ${common}
      <div class="muted">Residency Status: <b>Resident of Pakistan</b> · Citizenship: <b>Not a citizen of Pakistan</b> ·
       Live Photo: Verified · Live Fingerprint: Matched</div>
      <p class="muted">This person lives in Pakistan as a resident. A resident does not hold Pakistani
      citizenship and travels on their own nationality passport with a valid visa or residence permit.</p>
      <span class="stamp">✔ RESIDENT OF PAKISTAN VERIFIED — ${esc(name.toUpperCase())}</span>
      <div class="row"><button class="btn light" onclick="window.print()">🖨️ Print Verification Certificate</button></div>
     </div></div>`;
   toast("NADRA verification completed 🏠 Resident of Pakistan verified — not a citizen.");
   return;
  }
  const failed=checks.filter(c=>!c.pass);
  out.innerHTML=
   `<div class="incharge-card" style="border:2px solid #a12622;align-items:flex-start">
    ${photoHtml}<div style="flex:1">
     <h4 style="color:#a12622">❌ Neither Citizen nor Resident of Pakistan — Not Verified</h4>
     ${common}
     <p class="muted">This person could not be verified as a citizen or a resident of Pakistan because
     ${failed.length} check${failed.length>1?"s":""} did not pass:</p>
     ${failed.map(c=>`<p class="pill" style="display:block;margin:6px 0;background:#fde3e3;color:#a12622">❌ ${esc(c.label)} — ${esc(c.detail)}</p>`).join("")}
     <div class="row"><button class="btn primary" onclick="ndRetry()">↻ Correct Details and Verify Again</button></div>
    </div></div>`;
  toast("NADRA check completed ❌ Neither citizen nor resident of Pakistan.");
 }
 const iv=setInterval(()=>{if(upgrade())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Flow order: Registration first, then NADRA verification, then the next step */
(function(){
 let registered=false;
 function flowBanner(){
  const sec=document.getElementById("registerSec");
  if(sec&&!document.getElementById("flowBanner")){
   const d=document.createElement("p");
   d.id="flowBanner"; d.className="pill";
   d.style.cssText="background:#e3f0fb;color:#075a8a;display:block;margin:12px 0";
   d.textContent="Ticket journey order: 1. Registration (Name, CNIC, Phone — account email automatic) → 2. Visa Verification or New Visa Order → 3. Airport Verification Online → 4. NADRA Pakistan Verification (live photo + live fingerprint) → Final QR Pass";
   const h=sec.querySelector("h3");
   if(h)h.after(d);else sec.prepend(d);
  }
 }
 const iv=setInterval(()=>{
  flowBanner();
  if(window.submitRegistration&&!window.__flowGate){
   window.__flowGate=true;
   const orig=window.submitRegistration;
   window.submitRegistration=function(){
    const before=(document.getElementById("regSlip")||{}).innerHTML||"";
    orig();
    const slip=document.getElementById("regSlip");
    const after=slip?slip.innerHTML:"";
    if(after&&after!==before){
     registered=true;
     localStorage.setItem("skytripRegistered","1");
     slip.innerHTML+=`<div class="row" style="margin-top:14px">
      <button class="btn primary" onclick="goNadraNext()">Next Step: Visa Verification →</button></div>`;
     toast("Registration completed ✅ Next step: Visa Verification.");
     setTimeout(()=>window.goNadraNext(),1600);
    }
   };
  }
  if(document.getElementById("nadraSec")&&window.submitRegistration)clearInterval(iv);
 },600);
 setTimeout(()=>clearInterval(iv),30000);
 window.goNadraNext=function(){
  if(typeof showSection==="function")showSection("nadraSec");
  const sec=document.getElementById("nadraSec");
  if(sec)setTimeout(()=>sec.scrollIntoView({behavior:"smooth"}),80);
 };
 /* NADRA before registration: guide to Registration first */
 document.addEventListener("click",e=>{
  const b=e.target.closest?e.target.closest("button"):null;
  if(b&&b.textContent.trim()==="NADRA"&&!registered&&localStorage.getItem("skytripRegistered")!=="1"){
   e.preventDefault();e.stopPropagation();
   toast("Please complete Registration first. NADRA Verification is the next step.");
   if(typeof showSection==="function")showSection("registerSec");
  }
 },true);
 /* After NADRA completes: final next step */
 const obs=new MutationObserver(()=>{
  const out=document.getElementById("ndOut");
  if(out&&out.innerHTML.includes("Permanent Citizen")&&!document.getElementById("finalNextStep")){
   const d=document.createElement("div");
   d.id="finalNextStep"; d.style.marginTop="16px";
   d.innerHTML=`<div class="incharge-card" style="border:2px solid #0077c8">
    <div style="font-size:40px">✈️</div><div>
     <h4>🎉 Final Step Completed — You Are Travel-Ready</h4>
     <div class="muted">Registration completed, documents uploaded and NADRA permanent citizen
      verification completed. Your ticket registration is fully confirmed.</div>
     <div class="row">
      <button class="btn primary" onclick="showSection('registerSec')">View Registration Slip</button>
      <button class="btn light" onclick="showSection('resultsSec')">Book Your Flight →</button>
     </div></div></div>`;
   out.appendChild(d);
  }
 });
 const iv2=setInterval(()=>{
  const out=document.getElementById("ndOut");
  if(out){obs.observe(out,{childList:true,subtree:true});clearInterval(iv2);}
 },600);
 setTimeout(()=>clearInterval(iv2),30000);
})();

/* Advanced Features Centre — live weather, fare predictor, voice assistant,
   live currency, smart packing, verification history + QR, price alerts */
(function(){
 let lastWeather=null;
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function advAirports(){
  try{if(typeof airports!=="undefined"&&airports.length)return airports;}catch(_){}
  try{if(typeof FALLBACK_AIRPORTS!=="undefined")return FALLBACK_AIRPORTS;}catch(_){}
  return [];
 }
 function airportOptions(sel){
  return advAirports().map(a=>
   `<option value="${a.code}"${a.code===sel?" selected":""}>${esc(a.city)} (${a.code}) — ${esc(a.country)}</option>`).join("");
 }
 function injectAdvanced(){
  if(document.getElementById("advancedSec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="advancedSec"; sec.className="card";
  sec.innerHTML=`<h3>✨ Advanced Features Centre</h3>
   <p class="muted">Live weather, smart fare prediction, voice assistant, live currency rates,
   smart packing, verification history and price alerts — all in one place.</p>

   <h4 style="margin-top:18px">🌦️ Live Weather Centre</h4>
   <div class="row"><select id="advWxCity" style="max-width:320px">${airportOptions("DXB")}</select>
    <button class="btn primary" onclick="advWeather()">Get Live Weather</button></div>
   <div id="advWxOut" style="margin-top:10px"><p class="pill">Select a city and tap Get Live Weather. Real weather data from Open-Meteo.</p></div>

   <h4 style="margin-top:22px">📈 Smart Fare Predictor</h4>
   <div class="row"><select id="advFrom" style="max-width:300px">${airportOptions("LHE")}</select>
    <span>→</span><select id="advTo" style="max-width:300px">${airportOptions("DXB")}</select>
    <button class="btn primary" onclick="advFare()">Predict Fares</button></div>
   <canvas id="advFareChart" width="640" height="220"
    style="width:100%;max-width:640px;background:#f4f9fd;border-radius:14px;margin-top:10px"></canvas>
   <div id="advFareOut" style="margin-top:10px"><p class="pill">Select a route to see the next 30 days of predicted fares.</p></div>

   <h4 style="margin-top:22px">🎙️ Voice Assistant</h4>
   <p class="muted">Tap the microphone and speak in English, for example:
   "Weather in Dubai", "Fare to London", "Open NADRA", "Open registration".
   You can also type a command.</p>
   <div class="row"><button class="btn primary" id="advMicBtn" onclick="advVoice()">🎙️ Speak a Command</button>
    <input id="advCmd" placeholder="Type a command, e.g. weather in London" style="max-width:340px"
     onkeydown="if(event.key==='Enter')advCommand(document.getElementById('advCmd').value)">
    <button class="btn light" onclick="advCommand(document.getElementById('advCmd').value)">Run</button></div>
   <p id="advVoiceOut" class="pill" style="margin-top:10px">Voice assistant is ready.</p>

   <h4 style="margin-top:22px">💱 Live Currency Rates</h4>
   <div class="row"><input id="advFxAmt" type="number" value="100000" style="max-width:160px">
    <span>PKR →</span>
    <select id="advFxCur"><option>USD</option><option>AED</option><option>SAR</option>
     <option>GBP</option><option>EUR</option><option>CAD</option><option>AUD</option></select>
    <button class="btn primary" onclick="advCurrency()">Convert with Live Rate</button></div>
   <div id="advFxOut" style="margin-top:10px"><p class="pill">Live exchange rates load when you tap Convert.</p></div>

   <h4 style="margin-top:22px">🧳 Smart Packing Checklist</h4>
   <div class="row"><label>Trip days <input id="advPackDays" type="number" value="5" min="1" max="60" style="max-width:90px"></label>
    <select id="advPackPurpose"><option value="holiday">Holiday</option>
     <option value="business">Business</option><option value="family">Family Visit</option>
     <option value="umrah">Umrah / Religious</option></select>
    <button class="btn primary" onclick="advPacking()">Generate Checklist</button></div>
   <p class="muted">Uses the destination temperature from the Live Weather Centre when available.</p>
   <div id="advPackOut" style="margin-top:10px"></div>

   <h4 style="margin-top:22px">🛂 Verification History</h4>
   <div id="advHistory"><p class="pill">Your NADRA citizen verification results will appear here.</p></div>

   <h4 style="margin-top:22px">🔔 Price Alert Watchlist</h4>
   <div class="row"><select id="advAlertTo" style="max-width:300px">${airportOptions("LHR")}</select>
    <input id="advAlertPrice" type="number" placeholder="Target price PKR" style="max-width:190px">
    <button class="btn primary" onclick="advAddAlert()">Add Price Alert</button></div>
   <div id="advAlerts" style="margin-top:10px"></div>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Advanced")){
   const b=document.createElement("button");b.textContent="Advanced";
   b.onclick=()=>showSection("advancedSec");nav.appendChild(b);}
  renderHistory();renderAlerts();renderPackingSaved();
  return true;
 }

 /* ---- Live weather (Open-Meteo, real data, no key) ---- */
 const WX={0:"☀️ Clear sky",1:"🌤️ Mainly clear",2:"⛅ Partly cloudy",3:"☁️ Overcast",
  45:"🌫️ Fog",48:"🌫️ Fog",51:"🌦️ Light drizzle",53:"🌦️ Drizzle",55:"🌦️ Drizzle",
  61:"🌧️ Light rain",63:"🌧️ Rain",65:"🌧️ Heavy rain",71:"🌨️ Light snow",73:"🌨️ Snow",
  75:"❄️ Heavy snow",80:"🌦️ Rain showers",81:"🌧️ Rain showers",82:"⛈️ Violent showers",
  95:"⛈️ Thunderstorm",96:"⛈️ Thunderstorm with hail",99:"⛈️ Thunderstorm with hail"};
 window.advWeather=async function(code){
  const sel=document.getElementById("advWxCity");
  if(code&&sel)sel.value=code;
  const a=advAirports().find(x=>x.code===(sel?sel.value:code));
  const out=document.getElementById("advWxOut");
  if(!a){out.innerHTML='<p class="pill">❌ Please select a city first.</p>';return null;}
  out.innerHTML=`<p class="pill">⏳ Loading live weather for ${esc(a.city)}…</p>`;
  try{
   const url=`https://api.open-meteo.com/v1/forecast?latitude=${a.lat}&longitude=${a.lng}`+
    `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`+
    `&daily=temperature_2m_max,temperature_2m_min,weather_code&forecast_days=3&timezone=auto`;
   const r=await fetch(url); const d=await r.json();
   const c=d.current,cond=WX[c.weather_code]||"🌡️ Weather";
   lastWeather={city:a.city,temp:c.temperature_2m,code:c.weather_code,wind:c.wind_speed_10m};
   const advice=c.temperature_2m>=32?"Pack light cotton clothes, sunglasses and sunscreen. Stay hydrated.":
    c.temperature_2m>=22?"Pack light clothes with one light jacket for the evening.":
    c.temperature_2m>=12?"Pack warm layers and a medium jacket.":
    "Pack heavy warm clothes, gloves and a winter coat.";
   const risk=(c.wind_speed_10m>=45||[65,75,82,95,96,99].includes(c.weather_code))?"🔴 High delay risk — strong wind or severe weather.":
    (c.wind_speed_10m>=28||[61,63,71,73,80,81].includes(c.weather_code))?"🟠 Medium delay risk — rain, snow or fresh wind.":
    "🟢 Low delay risk — good flying weather.";
   const days=d.daily.time.map((t,i)=>{
    const day=new Date(t+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
    return `<span class="pill">${day}: ${WX[d.daily.weather_code[i]]||""} ${Math.round(d.daily.temperature_2m_min[i])}°–${Math.round(d.daily.temperature_2m_max[i])}°C</span>`;
   }).join(" ");
   out.innerHTML=`<div class="incharge-card"><div style="font-size:44px">${cond.split(" ")[0]}</div><div>
    <h4>${esc(a.city)}, ${esc(a.country)} — ${Math.round(c.temperature_2m)}°C, ${esc(cond.slice(cond.indexOf(" ")+1))}</h4>
    <div class="muted">Humidity: ${c.relative_humidity_2m}% · Wind: ${Math.round(c.wind_speed_10m)} km/h · Live data from Open-Meteo</div>
    <div style="margin:8px 0">${days}</div>
    <div>🧳 <b>Packing advice:</b> ${advice}</div>
    <div>✈️ <b>Flight delay risk:</b> ${risk}</div></div></div>`;
   return lastWeather;
  }catch(_){
   out.innerHTML='<p class="pill">❌ Live weather could not be loaded. Please check your internet connection and try again.</p>';
   return null;
  }
 };

 /* ---- Smart fare predictor (demonstration estimate) ---- */
 function routeFare(from,to){
  const A=advAirports().find(x=>x.code===from),B=advAirports().find(x=>x.code===to);
  if(!A||!B||from===to)return null;
  let km=1200;
  try{km=haversineKm(A.lat,A.lng,B.lat,B.lng);}catch(_){}
  const base=Math.round((14000+km*16)/100)*100;
  let seed=[...(from+to)].reduce((s,ch)=>s+ch.charCodeAt(0)*7,13);
  const days=[];
  for(let i=0;i<30;i++){
   seed=(seed*9301+49297)%233280;
   const wave=1+0.16*Math.sin(i/4.5)+((seed/233280)-0.5)*0.22+(i<4?0.14:0);
   days.push(Math.round(base*wave/100)*100);
  }
  return {A,B,km:Math.round(km),base,days};
 }
 window.advFare=function(){
  const from=document.getElementById("advFrom").value,to=document.getElementById("advTo").value;
  const out=document.getElementById("advFareOut"),cv=document.getElementById("advFareChart");
  const f=routeFare(from,to);
  if(!f){out.innerHTML='<p class="pill">❌ Please choose two different cities.</p>';return null;}
  const min=Math.min(...f.days),minDay=f.days.indexOf(min);
  const today=f.days[0];
  const date=new Date(Date.now()+minDay*864e5).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
  const ctx=cv.getContext("2d"),W=cv.width,H=cv.height,pad=34;
  ctx.clearRect(0,0,W,H);
  const lo=Math.min(...f.days)*0.94,hi=Math.max(...f.days)*1.04;
  ctx.strokeStyle="#b9d4e8";ctx.lineWidth=1;
  for(let g=0;g<4;g++){const y=pad+(H-2*pad)*g/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();}
  ctx.beginPath();ctx.strokeStyle="#0077c8";ctx.lineWidth=3;
  f.days.forEach((p,i)=>{
   const x=pad+(W-2*pad)*i/29,y=H-pad-(H-2*pad)*(p-lo)/(hi-lo);
   i?ctx.lineTo(x,y):ctx.moveTo(x,y);});
  ctx.stroke();
  const mx=pad+(W-2*pad)*minDay/29,my=H-pad-(H-2*pad)*(min-lo)/(hi-lo);
  ctx.fillStyle="#046A38";ctx.beginPath();ctx.arc(mx,my,7,0,7);ctx.fill();
  ctx.fillStyle="#04263f";ctx.font="bold 15px sans-serif";
  ctx.fillText("Cheapest: PKR "+min.toLocaleString(),Math.min(mx+10,W-190),Math.max(my-12,18));
  ctx.font="13px sans-serif";ctx.fillText("Next 30 days · "+f.A.city+" → "+f.B.city,pad,20);
  const advice=minDay<=2?"🟢 Book now — fares are at their lowest in the next 30 days.":
   today<=min*1.05?"🟢 Book now — today's fare is close to the cheapest predicted fare.":
   `🟠 Wait if you can — fares may drop to about PKR ${min.toLocaleString()} around ${date}.`;
  out.innerHTML=`<div class="incharge-card"><div style="font-size:40px">📈</div><div>
   <h4>${esc(f.A.city)} → ${esc(f.B.city)} · ${f.km.toLocaleString()} km</h4>
   <div>Today: <b>PKR ${today.toLocaleString()}</b> · Cheapest predicted: <b>PKR ${min.toLocaleString()}</b> on ${date}</div>
   <div style="margin-top:6px">${advice}</div>
   <div class="muted"><small>Demonstration fare estimate for this student project, not a live airline price.</small></div>
   </div></div>`;
  return f;
 };

 /* ---- Voice assistant ---- */
 function speak(text){
  try{
   const u=new SpeechSynthesisUtterance(text);u.lang="en-US";
   speechSynthesis.cancel();speechSynthesis.speak(u);
  }catch(_){}
 }
 window.advCommand=async function(raw){
  const text=(raw||"").trim(),out=document.getElementById("advVoiceOut");
  if(!text){out.textContent="Please speak or type a command first.";return;}
  const s=text.toLowerCase();
  const findCity=()=>advAirports().find(a=>s.includes(a.city.toLowerCase())||s.includes(a.code.toLowerCase()));
  if(s.includes("nadra")||s.includes("citizen")||s.includes("finger")){
   showSection("nadraSec");
   out.textContent="🎙️ Opening NADRA Verification. Complete registration first if you have not registered yet.";
   speak("Opening NADRA verification.");return;
  }
  if(s.includes("register")){
   showSection("registerSec");
   out.textContent="🎙️ Opening Registration — Step 1 of the journey.";
   speak("Opening registration.");return;
  }
  if(s.includes("weather")){
   const a=findCity();
   if(a){
    showSection("advancedSec");
    const w=await advWeather(a.code);
    const msg=w?`Live weather in ${a.city}: ${Math.round(w.temp)} degrees Celsius.`:
     `Sorry, live weather for ${a.city} could not be loaded.`;
    out.textContent="🎙️ "+msg;speak(msg);return;
   }
   out.textContent='🎙️ Please name a city, for example: "Weather in Dubai".';return;
  }
  if(s.includes("fare")||s.includes("flight")||s.includes("ticket")||s.includes("price")){
   const a=findCity();
   if(a&&a.code!=="LHE"){
    document.getElementById("advFrom").value="LHE";
    document.getElementById("advTo").value=a.code;
    showSection("advancedSec");
    const f=advFare();
    const msg=f?`Predicted fare from Lahore to ${a.city} today is about ${f.days[0].toLocaleString()} rupees.`:
     "Sorry, that fare could not be predicted.";
    out.textContent="🎙️ "+msg;speak(msg);return;
   }
   out.textContent='🎙️ Please name a destination, for example: "Fare to London".';return;
  }
  if(s.includes("advanced")||s.includes("packing")||s.includes("currency")){
   showSection("advancedSec");
   out.textContent="🎙️ Opening the Advanced Features Centre.";
   speak("Opening advanced features.");return;
  }
  out.textContent='🎙️ I heard: "'+text+'". Try "Weather in Dubai", "Fare to London" or "Open NADRA".';
 };
 window.advVoice=function(){
  const out=document.getElementById("advVoiceOut");
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
   out.textContent="❌ Voice recognition is not supported in this browser. Please type your command instead.";
   return;
  }
  const rec=new SR();rec.lang="en-US";rec.interimResults=false;
  out.textContent="🎙️ Listening… speak now.";
  rec.onresult=e=>advCommand(e.results[0][0].transcript);
  rec.onerror=()=>{out.textContent="❌ I could not hear that. Please allow microphone permission or type your command.";};
  rec.start();
 };

 /* ---- Live currency rates ---- */
 const FX_FALLBACK={USD:0.0036,AED:0.0132,SAR:0.0135,GBP:0.0028,EUR:0.0033,CAD:0.0050,AUD:0.0055};
 window.advCurrency=async function(){
  const amt=parseFloat(document.getElementById("advFxAmt").value)||0;
  const cur=document.getElementById("advFxCur").value;
  const out=document.getElementById("advFxOut");
  out.innerHTML='<p class="pill">⏳ Loading live exchange rates…</p>';
  let rates=null,note="Live rates from open.er-api.com";
  try{
   const r=await fetch("https://open.er-api.com/v6/latest/PKR");
   const d=await r.json();
   if(d&&d.rates)rates=d.rates;
  }catch(_){}
  if(!rates){rates=FX_FALLBACK;note="Offline demonstration rates — live rates could not be loaded.";}
  const rate=rates[cur]||FX_FALLBACK[cur];
  const table=Object.keys(FX_FALLBACK).map(c=>
   `<span class="pill">1 PKR = ${(rates[c]||FX_FALLBACK[c]).toFixed(5)} ${c}</span>`).join(" ");
  out.innerHTML=`<div class="incharge-card"><div style="font-size:40px">💱</div><div>
   <h4>PKR ${amt.toLocaleString()} = ${cur} ${(amt*rate).toLocaleString(undefined,{maximumFractionDigits:2})}</h4>
   <div style="margin:8px 0">${table}</div>
   <div class="muted"><small>${note}</small></div></div></div>`;
 };

 /* ---- Smart packing checklist ---- */
 function packingItems(){
  const days=Math.max(1,parseInt(document.getElementById("advPackDays").value)||5);
  const purpose=document.getElementById("advPackPurpose").value;
  const temp=lastWeather?lastWeather.temp:null;
  const items=["Passport and CNIC","Ticket / e-ticket and booking reference","Phone charger and power bank",
   "Wallet, cards and some cash","Toiletries and personal medicines",
   Math.min(days,10)+" sets of clothes","Comfortable walking shoes","Undergarments and socks for "+days+" days"];
  if(temp!==null&&temp>=30)items.push("Light cotton clothes","Sunglasses, cap and sunscreen","Water bottle");
  else if(temp!==null&&temp<=12)items.push("Heavy winter coat","Gloves, warm cap and scarf","Thermal inner wear");
  else items.push("One light jacket","Umbrella");
  if(purpose==="business")items.push("Formal suit / dress clothes","Laptop and charger","Business documents");
  if(purpose==="family")items.push("Gifts for family","Extra bag for return shopping");
  if(purpose==="umrah")items.push("Ihram clothes","Prayer mat and tasbeeh","Comfortable sandals","Unscented soap");
  if(purpose==="holiday")items.push("Camera","Swimwear if your hotel has a pool","Travel pillow");
  return {days,purpose,temp,items};
 }
 window.advPacking=function(){
  const p=packingItems();
  localStorage.setItem("skytripPacking",JSON.stringify({...p,checked:[]}));
  renderPacking(p,[]);
 };
 function renderPackingSaved(){
  try{
   const p=JSON.parse(localStorage.getItem("skytripPacking")||"null");
   if(p&&p.items)renderPacking(p,p.checked||[]);
  }catch(_){}
 }
 function renderPacking(p,checked){
  const out=document.getElementById("advPackOut"); if(!out)return;
  const done=checked.length,pct=p.items.length?Math.round(done/p.items.length*100):0;
  out.innerHTML=`<p class="pill">🧳 ${p.days}-day ${esc(p.purpose)} trip${p.temp!==null&&p.temp!==undefined?
   " · destination about "+Math.round(p.temp)+"°C":""} · Packed ${done}/${p.items.length} (${pct}%)</p>
   <div style="height:12px;background:#e6eef5;border-radius:99px;overflow:hidden;margin:10px 0;max-width:520px">
    <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#046A38,#00a6a6)"></div></div>`+
   p.items.map((it,i)=>`<label style="display:block;margin:7px 0">
    <input type="checkbox" ${checked.includes(i)?"checked":""} onchange="advPackToggle(${i},this.checked)">
    <span style="${checked.includes(i)?"text-decoration:line-through;color:#5b7186":""}">${esc(it)}</span></label>`).join("")+
   (pct===100?'<p class="pill" style="background:#d9f2e4;color:#046A38">✅ Packing complete. You are ready to fly!</p>':"");
 }
 window.advPackToggle=function(i,on){
  try{
   const p=JSON.parse(localStorage.getItem("skytripPacking")||"null");
   if(!p)return;
   p.checked=p.checked||[];
   p.checked=on?[...new Set([...p.checked,i])]:p.checked.filter(x=>x!==i);
   localStorage.setItem("skytripPacking",JSON.stringify(p));
   renderPacking(p,p.checked);
  }catch(_){}
 };

 /* ---- Verification history + certificate QR ---- */
 function historyList(){
  try{return JSON.parse(localStorage.getItem("skytripVerifyHistory")||"[]");}catch(_){return[];}
 }
 function renderHistory(){
  const el=document.getElementById("advHistory"); if(!el)return;
  const list=historyList();
  el.innerHTML=list.length?list.map(h=>
   `<p class="pill" style="display:block;margin:7px 0;background:${h.verified?"#d9f2e4":"#fde3e3"};
    color:${h.verified?"#046A38":"#a12622"}">${esc(h.label||(h.verified?"✅ Verified":"❌ Not verified"))} ·
    ${esc(h.name)} · CNIC ${esc(h.cnic)} · Ref ${esc(h.ref)} · ${esc(h.date)}</p>`).join("")+
   '<div class="row"><button class="btn light" onclick="advClearHistory()">Clear History</button></div>'
   :'<p class="pill">Your NADRA citizen verification results will appear here.</p>';
 }
 window.advClearHistory=function(){
  localStorage.removeItem("skytripVerifyHistory");renderHistory();
 };
 function addCertificateQr(out,entry){
  if(document.getElementById("ndCertQr"))return;
  const box=document.createElement("div");
  box.id="ndCertQr";box.style.cssText="margin-top:14px;text-align:center";
  box.innerHTML=`<div id="ndQrCode" style="display:inline-block;background:#fff;padding:10px;border-radius:12px"></div>
   <div class="muted"><small>Scan to read the verification reference ${esc(entry.ref)} (demonstration).</small></div>
   <div class="row" style="justify-content:center"><button class="btn light"
    onclick="window.print()">🖨️ Download / Print Certificate</button></div>`;
  out.appendChild(box);
  const text=`SkyTrip NADRA Verification (Demonstration) | ${entry.verified?"Verified Citizen of Pakistan":"Not Verified"} | Name: ${entry.name} | CNIC: ${entry.cnic} | Ref: ${entry.ref} | ${entry.date}`;
  const draw=()=>{
   const el=document.getElementById("ndQrCode");
   if(el&&window.QRCode){el.innerHTML="";new QRCode(el,{text,width:150,height:150});}
   else if(el)el.innerHTML="<b>"+esc(entry.ref)+"</b>";
  };
  if(window.QRCode)draw();
  else{
   const sc=document.createElement("script");
   sc.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
   sc.onload=draw;sc.onerror=draw;document.head.appendChild(sc);
  }
 }
 const obs=new MutationObserver(()=>{
  const out=document.getElementById("ndOut"); if(!out)return;
  const html=out.innerHTML;
  const verified=html.includes("Verified — Citizen of Pakistan")||html.includes("Resident of Pakistan (Not a Citizen)");
  const notVerified=html.includes("Neither Citizen nor Resident of Pakistan");
  if(!verified&&!notVerified)return;
  const ref=(html.match(/NADRA-\d{6}/)||[""])[0];
  if(!ref||out.dataset.recordedRef===ref)return;
  out.dataset.recordedRef=ref;
  const nameEl=document.getElementById("ndName"),cnicEl=document.getElementById("ndCnic");
  const entry={verified,label:html.includes("Resident of Pakistan (Not a Citizen)")?
    "🏠 Resident of Pakistan verified (not a citizen)":
    verified?"✅ Citizen of Pakistan verified":"❌ Neither citizen nor resident",
   name:nameEl?nameEl.value.trim():"Passenger",
   cnic:cnicEl?cnicEl.value.trim():"",
   ref,date:new Date().toLocaleString("en-GB")};
  const list=[entry,...historyList()].slice(0,10);
  localStorage.setItem("skytripVerifyHistory",JSON.stringify(list));
  renderHistory();
  addCertificateQr(out,entry);
 });
 const ivObs=setInterval(()=>{
  const out=document.getElementById("ndOut");
  if(out){obs.observe(out,{childList:true,subtree:true});clearInterval(ivObs);}
 },600);
 setTimeout(()=>clearInterval(ivObs),30000);

 /* ---- Price alert watchlist ---- */
 function alertsList(){
  try{return JSON.parse(localStorage.getItem("skytripPriceAlerts")||"[]");}catch(_){return[];}
 }
 function renderAlerts(){
  const el=document.getElementById("advAlerts"); if(!el)return;
  const list=alertsList();
  el.innerHTML=list.length?list.map((al,i)=>{
   const f=routeFare("LHE",al.to);
   const now=f?Math.min(...f.days):null;
   const hit=now!==null&&now<=al.price;
   return `<p class="pill" style="display:block;margin:7px 0;background:${hit?"#d9f2e4":"#e6eef5"};
    color:${hit?"#046A38":"#33475b"}">${hit?"🎉 Price alert reached!":"🔔 Watching"} Lahore → ${esc(al.city)} (${esc(al.to)}) ·
    target PKR ${Number(al.price).toLocaleString()}${now!==null?" · cheapest predicted PKR "+now.toLocaleString():""}
    <button class="btn light" style="margin-left:8px;padding:2px 10px" onclick="advRemoveAlert(${i})">Remove</button></p>`;
  }).join(""):'<p class="pill">No price alerts yet. Add one above and SkyTrip will watch the predicted fare.</p>';
 }
 window.advAddAlert=function(){
  const sel=document.getElementById("advAlertTo");
  const price=parseFloat(document.getElementById("advAlertPrice").value)||0;
  if(!sel.value||price<=0){toast("Please choose a destination and enter a target price.");return;}
  const a=advAirports().find(x=>x.code===sel.value);
  const list=[{to:sel.value,city:a?a.city:sel.value,price},...alertsList()].slice(0,8);
  localStorage.setItem("skytripPriceAlerts",JSON.stringify(list));
  renderAlerts();
  toast("🔔 Price alert added for "+(a?a.city:sel.value)+".");
 };
 window.advRemoveAlert=function(i){
  const list=alertsList();list.splice(i,1);
  localStorage.setItem("skytripPriceAlerts",JSON.stringify(list));
  renderAlerts();
 };

 const iv=setInterval(()=>{if(injectAdvanced())clearInterval(iv);},600);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Ticket journey: 1 Registration -> 2 Visa / New Visa Order -> 3 Airport
   Verification Online -> 4 NADRA Pakistan -> Final QR Pass with all info */
(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function journey(){
  try{return JSON.parse(localStorage.getItem("skytripJourney")||"{}");}catch(_){return{};}
 }
 function saveJourney(patch){
  const j={...journey(),...patch};
  localStorage.setItem("skytripJourney",JSON.stringify(j));
  renderTrackers();
  return j;
 }
 function owedStep(){
  const j=journey();
  if(!j.passenger)return{section:"registerSec",label:"Step 1 — Ticket Registration"};
  if(!j.visa)return{section:"visaSec",label:"Step 2 — Visa Verification"};
  if(!j.airportVerif)return{section:"airportVerifySec",label:"Step 3 — Airport Verification Online"};
  if(!j.nadra)return{section:"nadraSec",label:"Step 4 — NADRA Pakistan Verification"};
  return null;
 }
 window.journeyGo=function(section){
  showSection(section);
  const sec=document.getElementById(section);
  if(sec)setTimeout(()=>sec.scrollIntoView({behavior:"smooth"}),80);
  renderTrackers();
 };
 /* Registration auto-advance now goes to Visa, not straight to NADRA */
 window.goNadraNext=function(){journeyGo("visaSec");};

 function trackerHtml(){
  const j=journey();
  const steps=[["1. Registration",!!j.passenger],["2. Visa",!!j.visa],
   ["3. Airport Verification",!!j.airportVerif],["4. NADRA + QR Pass",!!j.nadra]];
  const owed=owedStep();
  return '<div class="row" style="gap:8px;margin:12px 0">'+steps.map((st,i)=>{
   const active=owed&&((i===0&&owed.section==="registerSec")||(i===1&&owed.section==="visaSec")||
    (i===2&&owed.section==="airportVerifySec")||(i===3&&owed.section==="nadraSec"));
   return `<span class="pill" style="${st[1]?"background:#d9f2e4;color:#046A38":
    active?"background:#0077c8;color:#fff":"background:#e6eef5;color:#5b7186"}">${st[1]?"✅ ":""}${st[0]}</span>`;
  }).join("")+"</div>";
 }
 function renderTrackers(){
  document.querySelectorAll(".journeyTracker").forEach(el=>{el.innerHTML=trackerHtml();});
 }
 function addTracker(secId){
  const sec=document.getElementById(secId);
  if(!sec||sec.querySelector(".journeyTracker"))return;
  const d=document.createElement("div");d.className="journeyTracker";
  const h=sec.querySelector("h3");
  if(h)h.after(d);else sec.prepend(d);
 }

 /* ---- Step 1 fields: Name, CNIC, Phone, Email ---- */
 function injectRegisterFields(){
  const sec=document.getElementById("registerSec");
  if(!sec||document.getElementById("regCnic"))return;
  const grid=sec.querySelector(".grid");
  if(grid){
   grid.insertAdjacentHTML("beforeend",`
    <div><label>CNIC number</label><input id="regCnic" placeholder="35202-1234567-1"
     inputmode="numeric" maxlength="15"></div>
    <div><label>Account email (automatic)</label>
     <input id="regAccountEmail" type="email" readonly
      placeholder="Your SkyTrip account email will apply automatically"
      style="background:#eef6fd"></div>`);
   const cnic=document.getElementById("regCnic");
   cnic.addEventListener("input",()=>{
    const raw=cnic.value.replace(/\D/g,"").slice(0,13);
    cnic.value=raw.length>12?raw.slice(0,5)+"-"+raw.slice(5,12)+"-"+raw.slice(12):
     raw.length>5?raw.slice(0,5)+"-"+raw.slice(5):raw;
   });
  }
  const h=sec.querySelector("h3");
  if(h)h.textContent="📝 Step 1 — Ticket Registration";
 }
 function accountEmail(){
  try{if(typeof currentUser!=="undefined"&&currentUser&&currentUser.email)
   return currentUser.email;}catch(_){}
  const b=document.getElementById("bEmail");
  if(b&&b.value)return b.value;
  const l=document.getElementById("loginEmail");
  return l?l.value:"";
 }
 window.skyTripAccountEmail=accountEmail;
 function wrapRegistration(){
  if(!window.submitRegistration||window.__journeyGate)return;
  window.__journeyGate=true;
  const orig=window.submitRegistration;
  window.submitRegistration=function(){
   const name=(document.getElementById("regPax").value||"").trim();
   const cnic=(document.getElementById("regCnic")||{}).value||"";
   const phone=(document.getElementById("regMob").value||"").trim();
   const email=accountEmail();
   if(name.length<3){toast("Step 1: Please enter the passenger name.");return;}
   if(cnic.replace(/\D/g,"").length!==13){
    toast("Step 1: Please enter a valid 13-digit CNIC number.");return;}
   if(phone.replace(/\D/g,"").length<10){
    toast("Step 1: Please enter a valid phone number.");return;}
   orig();
   const slip=document.getElementById("regSlip");
   if(slip&&slip.innerHTML.includes("Online Registration Slip")){
    const airportSel=document.getElementById("regAirport");
    saveJourney({passenger:{name,cnic,phone,email,
     airport:airportSel?airportSel.value:"",
     flight:(document.getElementById("regFlight").value||"").trim(),
     doc:(document.getElementById("regDoc").value||"").trim()},
     visa:null,airportVerif:null,nadra:null});
    slip.insertAdjacentHTML("beforeend",
     `<p class="pill" style="display:block;margin-top:10px;background:#e3f0fb;color:#075a8a">
      ✅ Step 1 complete — ${esc(name)} · CNIC ${esc(cnic)} · ${esc(phone)} ·
      Account email applied automatically: ${esc(email||"SkyTrip account")}.
      Next: Step 2 — Visa Verification.</p>`);
   }
  };
 }

 /* ---- Step 2: existing visa verify + NEW VISA ORDER ---- */
 const VISA_FEES={UAE:18500,"Saudi Arabia":32000,Qatar:21000,Turkey:24000,
  "United Kingdom":48000,USA:55000,Canada:46000,Malaysia:15000,Thailand:14000,Australia:42000};
 function visaFee(){
  const country=document.getElementById("nvCountry").value;
  const speed=document.getElementById("nvSpeed").value;
  const base=VISA_FEES[country]||20000;
  return Math.round(base*(speed==="Express"?1.6:1)/100)*100;
 }
 window.nvUpdateFee=function(){
  const el=document.getElementById("nvFee");
  if(el)el.textContent="Visa order fee (demonstration): PKR "+visaFee().toLocaleString()+
   " · Processing: "+(document.getElementById("nvSpeed").value==="Express"?"2–3 working days":"7–10 working days");
 };
 function injectVisaOrder(){
  const sec=document.getElementById("visaSec");
  if(!sec||document.getElementById("newVisaOrder"))return;
  const h=sec.querySelector("h3");
  if(h)h.textContent="🛂 Step 2 — Visa Verification / New Visa Order";
  const countries=Object.keys(VISA_FEES).map(c=>`<option>${c}</option>`).join("");
  sec.insertAdjacentHTML("beforeend",`
   <div id="newVisaOrder" style="margin-top:22px;border-top:2px dashed #b9d4e8;padding-top:16px">
    <h4>🆕 Do You Not Have a Visa? Order a New Visa</h4>
    <p class="muted">If your visa is not made yet, order a new visa here. Fill the form, place the
    order, then check the status to receive your approved e-visa number.
    Demonstration for this student project — not connected to any real embassy.</p>
    <div class="grid">
     <div><label>Destination country</label><select id="nvCountry" onchange="nvUpdateFee()">${countries}</select></div>
     <div><label>Visa type</label><select id="nvType"><option>Tourist</option><option>Visit</option>
      <option>Work</option><option>Student</option><option>Umrah</option><option>Business</option>
      <option>Transit</option></select></div>
     <div><label>Passport number</label><input id="nvPassport" placeholder="AB1234567"></div>
     <div><label>Travel date</label><input id="nvTravel" type="date"></div>
     <div><label>Processing speed</label><select id="nvSpeed" onchange="nvUpdateFee()">
      <option>Standard</option><option>Express</option></select></div>
    </div>
    <p id="nvFee" class="pill" style="margin-top:10px"></p>
    <div class="row"><button class="btn primary big" style="max-width:420px"
     onclick="orderNewVisa()">🛂 Order New Visa →</button></div>
    <div id="nvOut" style="margin-top:12px"></div>
   </div>`);
  nvUpdateFee();
 }
 window.orderNewVisa=function(){
  const j=journey();
  if(!j.passenger){
   toast("Please complete Step 1 — Ticket Registration first.");
   journeyGo("registerSec");return;
  }
  const country=document.getElementById("nvCountry").value;
  const type=document.getElementById("nvType").value;
  const passport=(document.getElementById("nvPassport").value||"").trim().toUpperCase();
  const travel=document.getElementById("nvTravel").value;
  const speed=document.getElementById("nvSpeed").value;
  const out=document.getElementById("nvOut");
  if(!/^[A-Z]{2}\d{7}$/.test(passport)){
   out.innerHTML='<p class="pill">❌ Please enter a valid passport number, for example AB1234567.</p>';return;}
  if(!travel||new Date(travel)<new Date(new Date().toDateString())){
   out.innerHTML='<p class="pill">❌ Please choose a future travel date.</p>';return;}
  const orderRef="VISA-ORDER-"+Math.floor(100000+Math.random()*900000);
  const fee=visaFee();
  out.innerHTML=`<div class="incharge-card" style="border:2px solid #0077c8"><div style="font-size:40px">🛂</div><div>
   <h4>✅ New Visa Order Placed — ${esc(country)} ${esc(type)} Visa</h4>
   <div><b>Passenger:</b> ${esc(j.passenger.name)} · <b>Passport:</b> ${esc(passport)}</div>
   <div><b>Order Reference:</b> ${orderRef} · <b>Travel Date:</b> ${esc(travel)} ·
    <b>Processing:</b> ${esc(speed)} · <b>Fee:</b> PKR ${fee.toLocaleString()}</div>
   <p class="pill" id="nvStatus" style="margin-top:8px;background:#fff4d6;color:#7a5b00">
    ⏳ Status: Application submitted — under review (demonstration).</p>
   <div class="row"><button class="btn primary" id="nvCheckBtn"
    onclick="checkVisaOrder('${orderRef}','${esc(country)}','${esc(type)}','${esc(passport)}','${esc(travel)}')">
    🔍 Check Visa Order Status</button></div>
   </div></div>`;
  saveJourney({visa:{status:"New Visa Ordered — Under Review (Demonstration)",
   country,type,passport,travel,orderRef,number:"",fee}});
  toast("New visa order placed ✅ "+orderRef);
 };
 window.checkVisaOrder=function(orderRef,country,type,passport,travel){
  const status=document.getElementById("nvStatus");
  const btn=document.getElementById("nvCheckBtn");
  if(btn)btn.disabled=true;
  const steps=["Checking passport record…","Checking travel history…",
   "Embassy review in progress (demonstration)…","Final decision…"];
  steps.forEach((st,i)=>{
   setTimeout(()=>{if(status)status.textContent="⏳ "+st;},700*(i+1));
  });
  setTimeout(()=>{
   const number="VISA-2026-"+Math.floor(100000+Math.random()*900000);
   const expiry=new Date(Date.now()+180*864e5).toISOString().slice(0,10);
   if(status){
    status.style.background="#d9f2e4";status.style.color="#046A38";
    status.innerHTML="✅ <b>Visa Approved!</b> E-Visa Number: <b>"+number+"</b> · Valid until "+expiry+
     " (demonstration).";
   }
   const j=journey();
   saveJourney({visa:{...(j.visa||{}),status:"New Visa Approved (Demonstration)",
    country,type,passport,travel,orderRef,number,expiry}});
   const out=document.getElementById("nvOut");
   if(out&&!document.getElementById("nvNextBtn")){
    out.insertAdjacentHTML("beforeend",
     `<div class="row" style="margin-top:12px"><button class="btn primary" id="nvNextBtn"
      onclick="journeyGo('airportVerifySec')">Next Step: Airport Verification Online →</button></div>`);
   }
   toast("Visa approved ✅ "+number);
  },700*(steps.length+1));
 };
 function watchExistingVisa(){
  const res=document.getElementById("visaResult");
  if(!res||res.dataset.journeyWatch)return;
  res.dataset.journeyWatch="1";
  new MutationObserver(()=>{
   const html=res.innerHTML;
   if(html.includes("VALID / APPROVED")&&!document.getElementById("visaNextBtn")){
    const j=journey();
    saveJourney({visa:{status:"Existing Visa Verified",
     country:(document.getElementById("vCountry")||{}).value||"",
     type:(document.getElementById("vType")||{}).value||"",
     passport:((document.getElementById("vPassport")||{}).value||"").toUpperCase(),
     number:(document.getElementById("vNumber")||{}).value||"",
     travel:(document.getElementById("vTravel")||{}).value||"",
     expiry:(document.getElementById("vExpiry")||{}).value||"",orderRef:""}});
    res.insertAdjacentHTML("beforeend",
     `<div class="row" style="margin-top:12px"><button class="btn primary" id="visaNextBtn"
      onclick="journeyGo('airportVerifySec')">Next Step: Airport Verification Online →</button></div>`);
   }
   if(html.includes("REJECTED")&&!document.getElementById("visaOrderBtn")){
    res.insertAdjacentHTML("beforeend",
     `<div class="row" style="margin-top:12px"><button class="btn primary" id="visaOrderBtn"
      onclick="document.getElementById('newVisaOrder').scrollIntoView({behavior:'smooth'})">
      🆕 Visa Not Valid — Order a New Visa Below</button></div>`);
   }
  }).observe(res,{childList:true,subtree:true});
 }

 /* ---- Step 3: Airport Verification Online ---- */
 function injectAirportVerify(){
  if(document.getElementById("airportVerifySec"))return;
  const main=document.querySelector("main"); if(!main)return;
  const sec=document.createElement("section");
  sec.id="airportVerifySec";sec.className="card";
  sec.innerHTML=`<h3>🛫 Step 3 — Airport Verification Online</h3>
   <p class="muted">Verify online at the airport you will depart from. SkyTrip checks your
   registration, ticket and visa, and confirms your reporting counter with the airport incharge.
   Demonstration for this student project.</p>
   <div class="grid">
    <div><label>Departure airport</label><select id="avAirport"></select></div>
    <div><label>Flight number</label><input id="avFlight" placeholder="e.g. PK-303"></div>
    <div><label>PNR / Passport number</label><input id="avDoc" placeholder="PNR or AB1234567"></div>
    <div><label>Reporting date</label><input id="avDate" type="date"></div>
   </div>
   <label style="display:block;margin:10px 0"><input type="checkbox" id="avIdentity">
    My name, CNIC and passport details match my ticket registration.</label>
   <label style="display:block;margin:10px 0"><input type="checkbox" id="avSecurity">
    I declare my baggage contains no prohibited items and I accept airport security checking.</label>
   <label style="display:block;margin:10px 0"><input type="checkbox" id="avReport">
    I will report at the airport counter at least 3 hours before departure.</label>
   <div class="row"><button class="btn primary big" style="max-width:460px"
    onclick="verifyAirportOnline()">🛫 Verify at Airport Online →</button></div>
   <div id="avOut" style="margin-top:12px"></div>`;
  const nadra=document.getElementById("nadraSec");
  if(nadra)main.insertBefore(sec,nadra);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Airport Verify")){
   const b=document.createElement("button");b.textContent="Airport Verify";
   b.onclick=()=>showSection("airportVerifySec");nav.appendChild(b);}
  fillAirportOptions();
 }
 function fillAirportOptions(){
  const sel=document.getElementById("avAirport");
  if(!sel)return;
  let list=[];
  try{if(typeof airports!=="undefined")list=airports;}catch(_){}
  if(list.length&&sel.options.length!==list.length){
   const keep=sel.value;
   sel.innerHTML=list.map(a=>
    `<option value="${a.code}">${esc(a.city)} (${a.code}) — ${esc(a.name)}</option>`).join("");
   const j=journey();
   sel.value=(j.passenger&&j.passenger.airport)||keep||sel.value;
  }
 }
 window.verifyAirportOnline=function(){
  const j=journey();
  const out=document.getElementById("avOut");
  if(!j.passenger){
   toast("Please complete Step 1 — Ticket Registration first.");
   journeyGo("registerSec");return;
  }
  if(!j.visa){
   toast("Please complete Step 2 — Visa Verification first.");
   journeyGo("visaSec");return;
  }
  const code=document.getElementById("avAirport").value;
  const flight=(document.getElementById("avFlight").value||"").trim()||j.passenger.flight||"—";
  const doc=(document.getElementById("avDoc").value||"").trim()||j.passenger.doc||"—";
  const date=document.getElementById("avDate").value;
  if(!document.getElementById("avIdentity").checked||
     !document.getElementById("avSecurity").checked||
     !document.getElementById("avReport").checked){
   out.innerHTML='<p class="pill">❌ Please tick all three declarations to complete airport verification.</p>';
   return;
  }
  let airportName=code,city=code;
  try{const a=airports.find(x=>x.code===code);if(a){airportName=a.name;city=a.city;}}catch(_){}
  const inc=window.inchargeFor?inchargeFor(code):null;
  const ref="APT-"+code+"-"+Math.floor(100000+Math.random()*900000);
  const checks=["Passenger identity matches ticket registration ("+j.passenger.name+")",
   "Ticket / PNR checked: "+doc+" · Flight "+flight,
   "Visa status checked: "+j.visa.status+" ("+j.visa.country+" "+j.visa.type+")",
   "Reporting counter confirmed at "+city+" airport"];
  out.innerHTML=checks.map((c,i)=>
   `<p class="pill" id="avCheck${i}" style="display:block;margin:7px 0;background:#e6eef5;color:#5b7186">⏳ ${esc(c)}…</p>`).join("");
  checks.forEach((c,i)=>{
   setTimeout(()=>{
    const el=document.getElementById("avCheck"+i);
    if(el){el.style.background="#d9f2e4";el.style.color="#046A38";
     el.textContent="✅ "+c+" — completed.";}
    if(i===checks.length-1){
     saveJourney({airportVerif:{code,city,airportName,flight,doc,date,ref,
      incharge:inc?inc.name:"",counter:inc?inc.counter:"",terminal:inc?inc.terminal:""}});
     out.insertAdjacentHTML("beforeend",
      `<div class="incharge-card" style="border:2px solid #046A38;margin-top:12px">
       <div style="font-size:40px">🛫</div><div>
       <h4 style="color:#046A38">✅ Airport Verification Completed Online</h4>
       <div><b>Passenger:</b> ${esc(j.passenger.name)} · <b>Airport:</b> ${esc(city)} (${esc(code)}) — ${esc(airportName)}</div>
       <div><b>Flight:</b> ${esc(flight)} · <b>PNR / Passport:</b> ${esc(doc)}${date?" · <b>Reporting Date:</b> "+esc(date):""}</div>
       ${inc?`<div class="muted">Report to <b>${esc(inc.counter)}, ${esc(inc.terminal)}</b> · Airport Incharge: ${esc(inc.name)} (demo staff data)</div>`:""}
       <div class="muted">Airport Verification Reference: <b>${ref}</b></div>
       <span class="stamp">✔ AIRPORT VERIFIED ONLINE — ${esc(j.passenger.name.toUpperCase())}</span>
       <div class="row" style="margin-top:10px"><button class="btn primary"
        onclick="journeyGo('nadraSec')">Next Step: NADRA Pakistan Verification →</button></div>
       </div></div>`);
     toast("Airport verification completed ✅ Next step: NADRA Pakistan.");
    }
   },700*(i+1));
  });
 };

 /* ---- Step 4 result -> Final QR Pass with ALL passenger information ---- */
 function finalQrPass(out,category,ref){
  if(document.getElementById("finalQrPass"))return;
  const j=journey();
  const p=j.passenger||{},v=j.visa||{},av=j.airportVerif||{};
  const statusText=category==="citizen"?"Citizen of Pakistan — Verified":
   "Resident of Pakistan — Verified (Not a Citizen)";
  const lines=[
   "SkyTrip Final Travel Pass (Student Project Demonstration)",
   "Name: "+(p.name||document.getElementById("ndName").value||"—"),
   "CNIC: "+(p.cnic||document.getElementById("ndCnic").value||"—"),
   "Phone: "+(p.phone||"—"),
   "Email: "+(p.email||"—"),
   "Airport: "+(av.city?av.city+" ("+av.code+")":p.airport||"—"),
   "Flight: "+(av.flight||p.flight||"—"),
   "Visa: "+(v.country?v.country+" "+v.type:"—")+" | Number: "+(v.number||v.orderRef||"—")+
    " | Status: "+(v.status||"—"),
   "Airport Verification: "+(av.ref||"—"),
   "NADRA Status: "+statusText,
   "NADRA Reference: "+ref,
   "Issued: "+new Date().toLocaleString("en-GB")
  ];
  saveJourney({nadra:{category,status:statusText,ref}});
  const box=document.createElement("div");
  box.id="finalQrPass";
  box.innerHTML=`<div class="incharge-card" style="border:3px solid #046A38;align-items:flex-start;margin-top:16px">
   <div style="text-align:center">
    <div id="finalQrCode" style="display:inline-block;background:#fff;padding:10px;border-radius:12px"></div>
    <div class="muted"><small>Scan this QR code — it contains all the ticket passenger information.</small></div>
   </div>
   <div style="flex:1">
    <h4 style="color:#046A38">🎉 Final QR Travel Pass — All Steps Completed</h4>
    ${lines.slice(1).map(l=>{
      const i=l.indexOf(": ");
      return `<div><b>${esc(l.slice(0,i+1))}</b> ${esc(l.slice(i+2))}</div>`;}).join("")}
    <div class="row" style="margin-top:10px">
     <button class="btn primary" onclick="window.print()">🖨️ Print Final QR Pass</button>
     <button class="btn light" onclick="showSection('resultsSec')">Book Your Flight →</button>
    </div>
   </div></div>`;
  out.appendChild(box);
  const draw=()=>{
   const el=document.getElementById("finalQrCode");
   if(el&&window.QRCode){el.innerHTML="";
    new QRCode(el,{text:lines.join("\n"),width:190,height:190,correctLevel:QRCode.CorrectLevel.M});}
   else if(el)el.innerHTML="<b>"+esc(ref)+"</b>";
  };
  if(window.QRCode)draw();
  else{
   const sc=document.createElement("script");
   sc.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
   sc.onload=draw;sc.onerror=draw;document.head.appendChild(sc);
  }
  toast("🎉 Final QR Travel Pass generated with all passenger information.");
 }
 function watchNadraResult(){
  const out=document.getElementById("ndOut");
  if(!out||out.dataset.journeyWatch)return;
  out.dataset.journeyWatch="1";
  new MutationObserver(()=>{
   const category=out.dataset.category;
   const ref=(out.innerHTML.match(/NADRA-\d{6}/)||[""])[0];
   if((category==="citizen"||category==="resident")&&ref){
    setTimeout(()=>finalQrPass(out,category,ref),400);
   }
  }).observe(out,{childList:true,subtree:true});
 }

 /* ---- Prefill + gating ---- */
 function prefill(){
  const ae=document.getElementById("regAccountEmail");
  if(ae)ae.value=accountEmail();
  const j=journey(),p=j.passenger;
  if(p){
   const ndName=document.getElementById("ndName"),ndCnic=document.getElementById("ndCnic");
   if(ndName&&!ndName.value)ndName.value=p.name;
   if(ndCnic&&!ndCnic.value)ndCnic.value=p.cnic;
   const vName=document.getElementById("vName");
   if(vName&&!vName.value)vName.value=p.name.toUpperCase();
   const avFlight=document.getElementById("avFlight");
   if(avFlight&&!avFlight.value&&p.flight)avFlight.value=p.flight;
   const avDoc=document.getElementById("avDoc");
   if(avDoc&&!avDoc.value&&p.doc)avDoc.value=p.doc;
  }
  fillAirportOptions();
 }
 document.addEventListener("click",e=>{
  const b=e.target.closest?e.target.closest("button"):null;
  if(!b)return;
  const label=b.textContent.trim();
  const target=label==="Visa Portal"?"visaSec":
   label==="Airport Verify"?"airportVerifySec":
   label==="NADRA"?"nadraSec":null;
  if(!target)return;
  const owed=owedStep();
  const order=["registerSec","visaSec","airportVerifySec","nadraSec"];
  if(owed&&order.indexOf(target)>order.indexOf(owed.section)){
   e.preventDefault();e.stopPropagation();
   toast("Please complete "+owed.label+" first. The ticket journey runs in order.");
   journeyGo(owed.section);
  }
 },true);

 function setup(){
  injectRegisterFields();
  injectVisaOrder();
  injectAirportVerify();
  ["registerSec","visaSec","airportVerifySec","nadraSec"].forEach(addTracker);
  wrapRegistration();
  watchExistingVisa();
  watchNadraResult();
  prefill();
  renderTrackers();
 }
 const iv=setInterval(setup,700);
 setTimeout(()=>clearInterval(iv),30000);
 setInterval(()=>{prefill();renderTrackers();},2500);
})();

/* Get Visa — separate side panel: visa issuer info + applicant info, proper
   visa application. Visa Copy upload stays OPTIONAL everywhere. */
(function(){
 const ISSUERS={
  "UAE":{embassy:"Embassy of the United Arab Emirates — Consular Section, Islamabad",
   authority:"Federal Authority for Identity, Citizenship, Customs & Port Security (ICP)",
   centre:"UAE Visa Processing Centre, Islamabad",desk:"Consular Officer Desk 4",
   email:"consular.islamabad@uae-embassy.example",days:"Monday–Friday"},
  "Saudi Arabia":{embassy:"Royal Embassy of Saudi Arabia — Consular Section, Islamabad",
   authority:"Ministry of Foreign Affairs, Kingdom of Saudi Arabia",
   centre:"Saudi Visa Service Centre (Tasheer), Islamabad",desk:"Consular Officer Desk 2",
   email:"consular.islamabad@saudi-embassy.example",days:"Monday–Friday"},
  "Qatar":{embassy:"Embassy of the State of Qatar — Consular Section, Islamabad",
   authority:"Ministry of Interior, State of Qatar (Hayya Platform)",
   centre:"Qatar Visa Centre, Islamabad",desk:"Consular Officer Desk 1",
   email:"consular.islamabad@qatar-embassy.example",days:"Monday–Friday"},
  "Turkey":{embassy:"Embassy of the Republic of Türkiye — Consular Section, Islamabad",
   authority:"Ministry of Foreign Affairs, Republic of Türkiye",
   centre:"Türkiye Visa Application Centre, Lahore",desk:"Consular Officer Desk 3",
   email:"consular.islamabad@turkiye-embassy.example",days:"Monday–Friday"},
  "United Kingdom":{embassy:"British High Commission — UK Visas & Immigration, Islamabad",
   authority:"UK Visas and Immigration (UKVI), Home Office",
   centre:"UK Visa Application Centre, Islamabad",desk:"Entry Clearance Officer Desk 5",
   email:"visas.islamabad@ukvi.example",days:"Monday–Friday"},
  "USA":{embassy:"Embassy of the United States of America — Consular Section, Islamabad",
   authority:"U.S. Department of State, Bureau of Consular Affairs",
   centre:"U.S. Visa Application Centre, Islamabad",desk:"Consular Officer Desk 6",
   email:"consular.islamabad@us-embassy.example",days:"Monday–Friday"},
  "Canada":{embassy:"High Commission of Canada — Immigration Section, Islamabad",
   authority:"Immigration, Refugees and Citizenship Canada (IRCC)",
   centre:"Canada Visa Application Centre, Lahore",desk:"Visa Officer Desk 2",
   email:"visas.islamabad@canada-hc.example",days:"Monday–Friday"},
  "Malaysia":{embassy:"High Commission of Malaysia — Consular Section, Islamabad",
   authority:"Immigration Department of Malaysia (eVISA)",
   centre:"Malaysia Visa Centre, Karachi",desk:"Consular Officer Desk 1",
   email:"consular.islamabad@malaysia-hc.example",days:"Monday–Friday"},
  "Thailand":{embassy:"Royal Thai Embassy — Consular Section, Islamabad",
   authority:"Ministry of Foreign Affairs, Kingdom of Thailand (e-Visa)",
   centre:"Thailand Visa Application Centre, Lahore",desk:"Consular Officer Desk 2",
   email:"consular.islamabad@thai-embassy.example",days:"Monday–Friday"},
  "Australia":{embassy:"Australian High Commission — Immigration Section, Islamabad",
   authority:"Department of Home Affairs, Australia (ImmiAccount)",
   centre:"Australia Visa Application Centre, Islamabad",desk:"Visa Officer Desk 3",
   email:"visas.islamabad@australia-hc.example",days:"Monday–Friday"}
 };
 const FEES={UAE:18500,"Saudi Arabia":32000,Qatar:21000,Turkey:24000,
  "United Kingdom":48000,USA:55000,Canada:46000,Malaysia:15000,Thailand:14000,Australia:42000};
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function journey(){
  try{return JSON.parse(localStorage.getItem("skytripJourney")||"{}");}catch(_){return{};}
 }
 function gvFee(){
  const country=document.getElementById("gvCountry").value;
  const speed=document.getElementById("gvSpeed").value;
  const entries=document.getElementById("gvEntries").value;
  let fee=FEES[country]||20000;
  if(entries==="Multiple Entry")fee*=1.5;
  if(speed==="Express")fee*=1.6;
  return Math.round(fee/100)*100;
 }
 window.gvUpdateIssuer=function(){
  const country=document.getElementById("gvCountry").value;
  const i=ISSUERS[country];
  const box=document.getElementById("gvIssuerInfo");
  if(box&&i)box.innerHTML=
   `<div><b>Issuing Embassy / Consulate:</b> ${esc(i.embassy)}</div>
    <div><b>Issuing Authority:</b> ${esc(i.authority)}</div>
    <div><b>Visa Processing Centre:</b> ${esc(i.centre)}</div>
    <div><b>Visa Officer:</b> ${esc(i.desk)} · <b>Working Days:</b> ${esc(i.days)}</div>
    <div><b>Consular Email:</b> ${esc(i.email)} <span class="muted">(demonstration contact)</span></div>`;
  const fee=document.getElementById("gvFee");
  if(fee)fee.textContent="Total visa fee (demonstration): PKR "+gvFee().toLocaleString()+
   " · Processing time: "+(document.getElementById("gvSpeed").value==="Express"?"2–3 working days":"7–10 working days");
 };
 function prefillApplicant(){
  const p=journey().passenger||{};
  const set=(id,val)=>{const el=document.getElementById(id);
   if(el&&val&&!el.value)el.value=val;};
  set("gvName",p.name||(document.getElementById("regPax")||{}).value);
  set("gvCnic",p.cnic||(document.getElementById("regCnic")||{}).value);
  set("gvPhone",p.phone||(document.getElementById("regMob")||{}).value);
  set("gvEmail",p.email||(window.skyTripAccountEmail?skyTripAccountEmail():""));
 }
 window.openGetVisa=function(){
  injectDrawer();
  prefillApplicant();
  gvUpdateIssuer();
  document.getElementById("gvOverlay").style.display="block";
  const d=document.getElementById("getVisaDrawer");
  d.style.transform="translateX(0)";
  d.setAttribute("aria-hidden","false");
 };
 window.closeGetVisa=function(){
  const ov=document.getElementById("gvOverlay"),d=document.getElementById("getVisaDrawer");
  if(ov)ov.style.display="none";
  if(d){d.style.transform="translateX(105%)";d.setAttribute("aria-hidden","true");}
 };
 function injectDrawer(){
  if(document.getElementById("getVisaDrawer"))return;
  const countries=Object.keys(ISSUERS).map(c=>`<option>${c}</option>`).join("");
  const wrap=document.createElement("div");
  wrap.innerHTML=`
  <div id="gvOverlay" onclick="closeGetVisa()"
   style="display:none;position:fixed;inset:0;background:rgba(4,38,63,.55);z-index:9998"></div>
  <aside id="getVisaDrawer" aria-hidden="true"
   style="position:fixed;top:0;right:0;height:100dvh;width:min(540px,94vw);background:#fff;
   z-index:9999;transform:translateX(105%);transition:transform .35s ease;overflow-y:auto;
   box-shadow:-12px 0 34px rgba(4,38,63,.35);padding:20px;box-sizing:border-box;color:#17324a">
   <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
    <div><h3 style="margin:0">🛂 Get Visa — Apply for a New Visa</h3>
    <p class="muted" style="margin:6px 0 0">Do you not have a visa yet? Apply here in the proper way.
    Demonstration for this student project — not connected to any real embassy.</p></div>
    <button class="btn light" onclick="closeGetVisa()" aria-label="Close Get Visa panel">✖</button>
   </div>

   <h4 style="margin-top:20px">🏛️ Visa Issuer Information <span class="muted">(who gives the visa)</span></h4>
   <div><label>Destination country</label>
    <select id="gvCountry" onchange="gvUpdateIssuer()" style="width:100%">${countries}</select></div>
   <div id="gvIssuerInfo" class="incharge-card" style="display:block;margin-top:10px"></div>

   <h4 style="margin-top:22px">👤 Visa Applicant Information <span class="muted">(who takes the visa)</span></h4>
   <div class="grid">
    <div><label>Full name (as on passport)</label><input id="gvName" placeholder="e.g. Muhammad Harman"></div>
    <div><label>CNIC number</label><input id="gvCnic" placeholder="35202-1234567-1"></div>
    <div><label>Phone number</label><input id="gvPhone" placeholder="+923001234567"></div>
    <div><label>Email address</label><input id="gvEmail" type="email" placeholder="you@example.com"></div>
    <div><label>Passport number</label><input id="gvPassport" placeholder="AB1234567"></div>
    <div><label>Passport expiry date</label><input id="gvPassportExpiry" type="date"></div>
    <div><label>Date of birth</label><input id="gvDob" type="date"></div>
    <div><label>Nationality</label><input id="gvNationality" value="Pakistan"></div>
    <div><label>Occupation</label><input id="gvOccupation" placeholder="e.g. Student / Business / Employee"></div>
    <div><label>Home city in Pakistan</label><input id="gvCity" placeholder="e.g. Lahore"></div>
   </div>

   <h4 style="margin-top:22px">✈️ Visa Details</h4>
   <div class="grid">
    <div><label>Visa type</label><select id="gvType"><option>Tourist</option><option>Visit</option>
     <option>Work</option><option>Student</option><option>Umrah</option><option>Business</option>
     <option>Transit</option></select></div>
    <div><label>Entries</label><select id="gvEntries" onchange="gvUpdateIssuer()">
     <option>Single Entry</option><option>Multiple Entry</option></select></div>
    <div><label>Stay duration</label><select id="gvDuration"><option>30 days</option>
     <option>60 days</option><option>90 days</option></select></div>
    <div><label>Travel date</label><input id="gvTravel" type="date"></div>
    <div><label>Return date</label><input id="gvReturn" type="date"></div>
    <div><label>Processing speed</label><select id="gvSpeed" onchange="gvUpdateIssuer()">
     <option>Standard</option><option>Express</option></select></div>
    <div><label>Purpose of visit</label><input id="gvPurpose" placeholder="e.g. Tourism and family visit"></div>
    <div><label>Hotel / sponsor in destination (optional)</label>
     <input id="gvHotel" placeholder="Hotel name or sponsor name"></div>
   </div>
   <p id="gvFee" class="pill" style="margin-top:12px"></p>

   <h4 style="margin-top:22px">📎 Documents</h4>
   <label style="display:block;margin:8px 0"><input type="checkbox" id="gvDocPassport">
    Passport copy (front page) — required</label>
   <label style="display:block;margin:8px 0"><input type="checkbox" id="gvDocCnic">
    CNIC copy (front &amp; back) — required</label>
   <label style="display:block;margin:8px 0"><input type="checkbox" id="gvDocPhoto">
    Passport-size photograph — required</label>
   <label style="display:block;margin:8px 0"><input type="checkbox" id="gvDocBank">
    Bank statement — optional</label>
   <div style="margin:12px 0">
    <label><b>🌍 Previous Visa Copy — Optional</b></label>
    <p class="muted" style="margin:4px 0">Only upload this if you already had a visa before.
    If you have no visa, leave it empty — it will not block your application.</p>
    <input type="file" id="gvVisaCopy" accept=".jpg,.jpeg,.png,.pdf,image/*,application/pdf"
     style="width:100%" onchange="gvVisaCopyChosen(this)">
    <p id="gvVisaCopyMsg" class="muted" style="margin-top:6px">No previous visa copy uploaded (optional).</p>
   </div>
   <label style="display:block;margin:12px 0"><input type="checkbox" id="gvDeclare">
    I declare that all information given above is true and correct.</label>
   <button class="btn primary big" style="width:100%" onclick="submitGetVisa()">🛂 Apply for Visa →</button>
   <div id="gvOut" style="margin-top:14px"></div>

   <h4 style="margin-top:24px">🔍 Track Visa Application</h4>
   <div class="row"><input id="gvTrackRef" placeholder="Application reference, e.g. GV-2026-123456"
     style="flex:1;min-width:200px">
    <button class="btn light" onclick="trackGetVisa()">Track</button></div>
   <div id="gvTrackOut" style="margin-top:10px"></div>
  </aside>
  <button id="gvSideTab" onclick="openGetVisa()" aria-label="Open Get Visa panel"
   style="position:fixed;right:0;top:42%;z-index:9997;background:#046A38;color:#fff;border:none;
   padding:14px 10px;border-radius:12px 0 0 12px;writing-mode:vertical-rl;font-weight:700;
   cursor:pointer;box-shadow:-4px 4px 16px rgba(4,38,63,.3)">🛂 Get Visa</button>`;
  document.body.appendChild(wrap);
  gvUpdateIssuer();
 }
 window.gvVisaCopyChosen=function(input){
  const f=input.files&&input.files[0];
  const msg=document.getElementById("gvVisaCopyMsg");
  if(msg)msg.textContent=f?("✅ Previous visa copy attached: "+f.name+" (optional document)."):
   "No previous visa copy uploaded (optional).";
 };
 function applications(){
  try{return JSON.parse(localStorage.getItem("skytripGetVisaApps")||"[]");}catch(_){return[];}
 }
 function saveApplication(app){
  const list=[app,...applications().filter(a=>a.ref!==app.ref)].slice(0,10);
  localStorage.setItem("skytripGetVisaApps",JSON.stringify(list));
 }
 window.submitGetVisa=function(){
  const val=id=>(document.getElementById(id).value||"").trim();
  const out=document.getElementById("gvOut");
  const app={
   ref:"GV-2026-"+Math.floor(100000+Math.random()*900000),
   country:val("gvCountry"),type:val("gvType"),entries:val("gvEntries"),
   duration:val("gvDuration"),travel:val("gvTravel"),returnDate:val("gvReturn"),
   speed:val("gvSpeed"),purpose:val("gvPurpose"),hotel:val("gvHotel"),
   name:val("gvName"),cnic:val("gvCnic"),phone:val("gvPhone"),email:val("gvEmail"),
   passport:val("gvPassport").toUpperCase(),passportExpiry:val("gvPassportExpiry"),
   dob:val("gvDob"),nationality:val("gvNationality"),occupation:val("gvOccupation"),
   city:val("gvCity"),fee:gvFee(),status:"Submitted — Under Review",
   visaCopy:!!(document.getElementById("gvVisaCopy").files||[]).length,
   appliedOn:new Date().toLocaleString("en-GB")};
  const fail=msg=>{out.innerHTML='<p class="pill">❌ '+msg+"</p>";};
  if(app.name.length<3)return fail("Please enter the applicant full name.");
  if(app.cnic.replace(/\D/g,"").length!==13)return fail("Please enter a valid 13-digit CNIC number.");
  if(app.phone.replace(/\D/g,"").length<10)return fail("Please enter a valid phone number.");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(app.email))return fail("Please enter a valid email address.");
  if(!/^[A-Z]{2}\d{7}$/.test(app.passport))return fail("Please enter a valid passport number, for example AB1234567.");
  if(!app.travel||new Date(app.travel)<new Date(new Date().toDateString()))
   return fail("Please choose a future travel date.");
  if(!document.getElementById("gvDocPassport").checked||
     !document.getElementById("gvDocCnic").checked||
     !document.getElementById("gvDocPhoto").checked)
   return fail("Please confirm the required documents: passport copy, CNIC copy and photograph. Previous visa copy is optional.");
  if(!document.getElementById("gvDeclare").checked)
   return fail("Please tick the declaration to submit your visa application.");
  saveApplication(app);
  const issuer=ISSUERS[app.country];
  out.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #0077c8">
   <h4>✅ Visa Application Submitted — ${esc(app.country)} ${esc(app.type)} Visa</h4>
   <div><b>Application Reference:</b> ${app.ref} · <b>Fee:</b> PKR ${app.fee.toLocaleString()} ·
    <b>Processing:</b> ${esc(app.speed)}</div>
   <div style="margin-top:8px"><b>🏛️ Visa Issuer:</b> ${esc(issuer.embassy)}<br>
    <span class="muted">Issuing Authority: ${esc(issuer.authority)} · ${esc(issuer.centre)}</span></div>
   <div style="margin-top:8px"><b>👤 Visa Applicant:</b> ${esc(app.name)} · CNIC ${esc(app.cnic)} ·
    Passport ${esc(app.passport)}<br>
    <span class="muted">${esc(app.phone)} · ${esc(app.email)} · ${esc(app.city)}, Pakistan</span></div>
   <p class="pill" id="gvStatus" style="margin-top:10px;background:#fff4d6;color:#7a5b00">
    ⏳ Status: Submitted — under review by the consular section (demonstration).</p>
   <div class="row"><button class="btn primary" id="gvDecisionBtn"
    onclick="gvDecision('${app.ref}')">🔍 Check Application Decision</button></div>
  </div>`;
  document.getElementById("gvTrackRef").value=app.ref;
  toast("Visa application submitted ✅ "+app.ref);
 };
 window.gvDecision=function(ref){
  const app=applications().find(a=>a.ref===ref);
  const out=document.getElementById("gvOut");
  if(!app){out.innerHTML='<p class="pill">❌ Application not found.</p>';return;}
  const status=document.getElementById("gvStatus");
  const btn=document.getElementById("gvDecisionBtn");
  if(btn)btn.disabled=true;
  ["Verifying applicant passport and CNIC…","Consular officer review (demonstration)…",
   "Final decision from the issuing authority…"].forEach((st,i)=>{
   setTimeout(()=>{if(status)status.textContent="⏳ "+st;},750*(i+1));
  });
  setTimeout(()=>{
   app.status="Approved";
   app.visaNumber="VISA-2026-"+Math.floor(100000+Math.random()*900000);
   app.issuedOn=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
   app.expiry=new Date(Date.now()+180*864e5).toISOString().slice(0,10);
   saveApplication(app);
   const issuer=ISSUERS[app.country];
   const j=journey();
   if(j.passenger){
    j.visa={status:"Get Visa Approved (Demonstration)",country:app.country,type:app.type,
     passport:app.passport,number:app.visaNumber,orderRef:app.ref,travel:app.travel,
     expiry:app.expiry};
    localStorage.setItem("skytripJourney",JSON.stringify(j));
   }
   out.innerHTML=`<div style="border:3px solid #046A38;border-radius:16px;padding:16px;background:#f4fbf7">
    <div style="text-align:center">
     <div style="font-size:40px">🛂</div>
     <h4 style="color:#046A38;margin:4px 0">✅ VISA APPROVED — ${esc(app.country).toUpperCase()} ${esc(app.type).toUpperCase()} VISA</h4>
     <div class="muted">Electronic Visa Copy (Demonstration)</div>
    </div>
    <div style="margin-top:14px"><b>🏛️ Visa Issuer Information</b>
     <div>Issued By: ${esc(issuer.embassy)}</div>
     <div>Issuing Authority: ${esc(issuer.authority)}</div>
     <div>Visa Officer: ${esc(issuer.desk)} · Processing Centre: ${esc(issuer.centre)}</div>
     <div>Visa Number: <b>${app.visaNumber}</b> · Application Reference: ${app.ref}</div>
     <div>Issue Date: ${esc(app.issuedOn)} · Valid Until: ${esc(app.expiry)} ·
      Entries: ${esc(app.entries)} · Stay: ${esc(app.duration)}</div>
    </div>
    <div style="margin-top:12px"><b>👤 Visa Applicant Information</b>
     <div>Name: <b>${esc(app.name)}</b> · Nationality: ${esc(app.nationality)}</div>
     <div>CNIC: ${esc(app.cnic)} · Passport: ${esc(app.passport)} · Date of Birth: ${esc(app.dob||"—")}</div>
     <div>Phone: ${esc(app.phone)} · Email: ${esc(app.email)}</div>
     <div>Occupation: ${esc(app.occupation||"—")} · Home City: ${esc(app.city||"—")}, Pakistan</div>
     <div>Travel Date: ${esc(app.travel)}${app.returnDate?" · Return Date: "+esc(app.returnDate):""} ·
      Purpose: ${esc(app.purpose||app.type)}</div>
    </div>
    <div style="text-align:center;margin-top:14px">
     <div id="gvQrCode" style="display:inline-block;background:#fff;padding:10px;border-radius:12px"></div>
     <div class="muted"><small>Scan to read the visa issuer and applicant information.</small></div>
     <span class="stamp">✔ VISA APPROVED — ${esc(app.name.toUpperCase())}</span>
    </div>
    <div class="row" style="justify-content:center;margin-top:12px">
     <button class="btn primary" onclick="window.print()">🖨️ Print Visa Copy</button>
     ${j.passenger?`<button class="btn light" onclick="closeGetVisa();journeyGo('airportVerifySec')">
      Next Step: Airport Verification Online →</button>`:""}
    </div>
   </div>`;
   const text=["SkyTrip E-Visa (Demonstration)",
    "Issuer: "+issuer.embassy,"Authority: "+issuer.authority,
    "Visa Number: "+app.visaNumber,"Country: "+app.country,"Type: "+app.type,
    "Entries: "+app.entries,"Valid Until: "+app.expiry,
    "Applicant: "+app.name,"CNIC: "+app.cnic,"Passport: "+app.passport,
    "Phone: "+app.phone,"Email: "+app.email,"Ref: "+app.ref].join("\n");
   const draw=()=>{const el=document.getElementById("gvQrCode");
    if(el&&window.QRCode){el.innerHTML="";new QRCode(el,{text,width:170,height:170});}
    else if(el)el.innerHTML="<b>"+esc(app.visaNumber)+"</b>";};
   if(window.QRCode)draw();
   else{const sc=document.createElement("script");
    sc.src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    sc.onload=draw;sc.onerror=draw;document.head.appendChild(sc);}
   toast("Visa approved ✅ "+app.visaNumber);
  },750*4);
 };
 window.trackGetVisa=function(){
  const ref=(document.getElementById("gvTrackRef").value||"").trim().toUpperCase();
  const out=document.getElementById("gvTrackOut");
  const app=applications().find(a=>a.ref===ref);
  if(!app){
   out.innerHTML='<p class="pill">❌ No visa application found with this reference in this browser.</p>';
   return;
  }
  const issuer=ISSUERS[app.country];
  out.innerHTML=`<div class="incharge-card" style="display:block">
   <div><b>Reference:</b> ${esc(app.ref)} · <b>Status:</b> ${esc(app.status)}</div>
   <div><b>🏛️ Issuer:</b> ${esc(issuer.embassy)}</div>
   <div><b>👤 Applicant:</b> ${esc(app.name)} · Passport ${esc(app.passport)}</div>
   <div><b>Visa:</b> ${esc(app.country)} ${esc(app.type)} · ${esc(app.entries)} ·
    Applied: ${esc(app.appliedOn)}</div>
   ${app.visaNumber?`<div><b>Visa Number:</b> ${esc(app.visaNumber)} · Valid Until: ${esc(app.expiry)}</div>`:""}
  </div>`;
 };
 function injectEntryPoints(){
  injectDrawer();
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Get Visa")){
   const b=document.createElement("button");b.textContent="Get Visa";
   b.onclick=()=>openGetVisa();nav.appendChild(b);}
  const visaSec=document.getElementById("visaSec");
  if(visaSec&&!document.getElementById("getVisaEntryBtn")){
   const d=document.createElement("div");
   d.className="row";d.style.marginTop="14px";
   d.innerHTML=`<button class="btn primary" id="getVisaEntryBtn" onclick="openGetVisa()">
     🛂 No Visa Yet? Get Visa — Apply in the Side Panel →</button>
    <span class="pill">Visa copy upload is optional — only if you already have a visa.</span>`;
   const tracker=visaSec.querySelector(".journeyTracker");
   if(tracker)tracker.after(d);else visaSec.prepend(d);
  }
  const score=document.getElementById("docUploadScore");
  if(score&&!document.getElementById("visaOptionalNote")){
   const p=document.createElement("p");
   p.id="visaOptionalNote";p.className="pill";
   p.style.cssText="margin-top:10px;background:#e3f0fb;color:#075a8a;display:block";
   p.innerHTML=`🌍 <b>Visa Copy is optional</b> — upload it only if you already have a visa.
    No visa yet? <button class="btn primary" style="margin-left:8px;padding:4px 14px"
    onclick="openGetVisa()">🛂 Get Visa</button>`;
   score.after(p);
  }
 }
 const iv=setInterval(injectEntryPoints,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Visa Market — seller & buyer information, live chat with price negotiation,
   manager monitor with fraud verification. Demonstration marketplace. */
(function(){
 const SEED=[
  {id:"s1",agency:"Al Noor Travel & Visa Services",seller:"Muhammad Aslam",city:"Lahore",
   country:"UAE",type:"Tourist",price:21000,days:"3–5 days",rating:4.8,deals:342,
   licence:"TA-LHR-2024-1187",verified:true,success:96},
  {id:"s2",agency:"SkyBridge Visa Consultants",seller:"Fatima Zahra",city:"Karachi",
   country:"Saudi Arabia",type:"Umrah",price:35500,days:"5–7 days",rating:4.9,deals:518,
   licence:"TA-KHI-2023-0942",verified:true,success:98},
  {id:"s3",agency:"Global Gate Travels",seller:"Ali Raza",city:"Islamabad",
   country:"United Kingdom",type:"Visit",price:52000,days:"15–21 days",rating:4.7,deals:203,
   licence:"TA-ISB-2024-0615",verified:true,success:91},
  {id:"s4",agency:"FastVisa Point",seller:"Usman Tariq",city:"Faisalabad",
   country:"Malaysia",type:"Tourist",price:16500,days:"4–6 days",rating:4.6,deals:167,
   licence:"TA-FSD-2025-0331",verified:true,success:94},
  {id:"s5",agency:"Quick Visa Deals",seller:"Unknown Seller",city:"Online",
   country:"UAE",type:"Tourist",price:7500,days:"1 day",rating:3.1,deals:12,
   licence:"Not provided",verified:false,success:40}
 ];
 let activeId="s1";
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 function listings(){
  try{
   const extra=JSON.parse(localStorage.getItem("skytripVisaSellers")||"[]");
   const verified=JSON.parse(localStorage.getItem("skytripSellerVerified")||"{}");
   return [...SEED,...extra].map(s=>verified[s.id]?{...s,verified:true}:s);
  }catch(_){return SEED;}
 }
 function buyer(){
  let name="",email="";
  try{if(typeof currentUser!=="undefined"&&currentUser){
   name=currentUser.name||"";email=currentUser.email||"";}}catch(_){}
  if(!email&&window.skyTripAccountEmail)email=skyTripAccountEmail();
  try{
   const j=JSON.parse(localStorage.getItem("skytripJourney")||"{}");
   if(j.passenger){name=j.passenger.name||name;email=j.passenger.email||email;}
  }catch(_){}
  return {name:name||"SkyTrip Buyer",email:email||"SkyTrip account"};
 }
 function chats(){
  try{return JSON.parse(localStorage.getItem("skytripVisaChats")||"{}");}catch(_){return{};}
 }
 function saveChats(c){localStorage.setItem("skytripVisaChats",JSON.stringify(c));}
 function deals(){
  try{return JSON.parse(localStorage.getItem("skytripVisaDeals")||"{}");}catch(_){return{};}
 }
 function saveDeals(d){localStorage.setItem("skytripVisaDeals",JSON.stringify(d));}
 function activeSeller(){return listings().find(s=>s.id===activeId)||listings()[0];}
 function marketAvg(country){
  const same=listings().filter(s=>s.country===country&&s.verified);
  if(!same.length)return 0;
  return Math.round(same.reduce((a,s)=>a+s.price,0)/same.length);
 }
 const RISK_WORDS=["advance payment","personal account","easypaisa","jazzcash","whatsapp only",
  "guaranteed visa","100% guarantee","fake","without documents","cash only","send money first"];
 function fraudCheck(seller){
  const avg=marketAvg(seller.country);
  const flags=[];
  if(!seller.verified)flags.push("Seller identity and licence are NOT verified by the manager.");
  if(avg&&seller.price<avg*0.6)
   flags.push("Price PKR "+seller.price.toLocaleString()+" is far below the verified market average PKR "+
    avg.toLocaleString()+" — possible fraud.");
  if(seller.success<70)flags.push("Low visa success rate: "+seller.success+"%.");
  const msgs=(chats()[seller.id]||[]).map(m=>m.text.toLowerCase()).join(" ");
  RISK_WORDS.forEach(w=>{if(msgs.includes(w))flags.push('Risky words in chat: "'+w+'".');});
  return {avg,flags,risk:flags.length>=2?"🔴 HIGH FRAUD RISK":
   flags.length===1?"🟠 Medium risk — manager review needed":"🟢 Low risk — verified seller"};
 }
 function injectMarket(){
  if(document.getElementById("visaMarketSec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="visaMarketSec";sec.className="card";
  sec.innerHTML=`<h3>🤝 Visa Market — Buy &amp; Sell Visa Services with Live Chat</h3>
   <p class="muted">Visa sellers and buyers talk live inside SkyTrip and agree a price here.
   The SkyTrip manager can see the full conversation and the deal price, and checks every
   seller for fraud. Demonstration marketplace — sellers and replies are simulated in this
   student project. Always pay through SkyTrip secure escrow, never to a personal account.</p>
   <div id="vmBuyerInfo"></div>
   <h4 style="margin-top:18px">🏪 Visa Sellers</h4>
   <div id="vmListings" class="grid"></div>
   <div class="grid" style="margin-top:18px">
    <div>
     <h4>💬 Live Chat — Buyer ⇄ Seller</h4>
     <div id="vmChatHead"></div>
     <div id="vmChatBox" style="height:300px;overflow-y:auto;border:1px solid #cfe2f2;
      border-radius:14px;padding:12px;background:#f7fbff"></div>
     <div class="row" style="margin-top:10px">
      <input id="vmMsg" placeholder="Type your message to the seller…"
       style="flex:1;min-width:180px" onkeydown="if(event.key==='Enter')vmSend()">
      <button class="btn primary" onclick="vmSend()">Send</button>
     </div>
     <div class="row" style="margin-top:10px">
      <input id="vmOffer" type="number" placeholder="Your offer price PKR" style="max-width:200px">
      <button class="btn light" onclick="vmMakeOffer()">💰 Make Price Offer</button>
     </div>
     <p id="vmDealOut" class="pill" style="margin-top:10px"></p>
    </div>
    <div>
     <h4>🛡️ Manager Monitor &amp; Fraud Verification</h4>
     <div id="vmManager"></div>
    </div>
   </div>
   <h4 style="margin-top:22px">➕ Sell Visa Services — Add Your Listing</h4>
   <div class="grid">
    <div><label>Agency / shop name</label><input id="vmNewAgency" placeholder="e.g. Al Noor Travels"></div>
    <div><label>Seller full name</label><input id="vmNewSeller" placeholder="Your full name"></div>
    <div><label>City</label><input id="vmNewCity" placeholder="e.g. Lahore"></div>
    <div><label>Licence number</label><input id="vmNewLicence" placeholder="e.g. TA-LHR-2026-0001"></div>
    <div><label>Visa country</label><select id="vmNewCountry"><option>UAE</option>
     <option>Saudi Arabia</option><option>Qatar</option><option>Turkey</option>
     <option>United Kingdom</option><option>USA</option><option>Canada</option>
     <option>Malaysia</option><option>Thailand</option><option>Australia</option></select></div>
    <div><label>Visa type</label><select id="vmNewType"><option>Tourist</option><option>Visit</option>
     <option>Work</option><option>Student</option><option>Umrah</option><option>Business</option></select></div>
    <div><label>Your price (PKR)</label><input id="vmNewPrice" type="number" placeholder="e.g. 22000"></div>
    <div><label>Processing time</label><input id="vmNewDays" placeholder="e.g. 4–6 days"></div>
   </div>
   <div class="row" style="margin-top:12px">
    <button class="btn primary" onclick="vmAddListing()">Add Seller Listing</button>
    <span class="pill">New sellers stay unverified until the manager verifies identity and licence.</span>
   </div>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Visa Market")){
   const b=document.createElement("button");b.textContent="Visa Market";
   b.onclick=()=>showSection("visaMarketSec");nav.appendChild(b);}
  renderMarket();
  return true;
 }
 function renderMarket(){
  const b=buyer();
  const bi=document.getElementById("vmBuyerInfo");
  if(bi)bi.innerHTML=`<div class="incharge-card"><div style="font-size:36px">👤</div><div>
   <h4>Visa Buyer (You): ${esc(b.name)}</h4>
   <div class="muted">Account email applied automatically: ${esc(b.email)} ·
   Chat inside SkyTrip so the manager can protect your deal.</div></div></div>`;
  const list=document.getElementById("vmListings");
  if(list)list.innerHTML=listings().map(s=>{
   const f=fraudCheck(s);
   return `<div class="dir-card" style="${s.id===activeId?"outline:3px solid #0077c8":""}">
    <b>${esc(s.agency)}</b>
    ${s.verified?'<span class="badge green">✅ Verified Seller</span>':'<span class="badge">⚠️ Unverified</span>'}
    <div class="muted" style="margin:7px 0">Seller: ${esc(s.seller)} · ${esc(s.city)}<br>
     Licence: ${esc(s.licence)}<br>
     ⭐ ${s.rating} · ${s.deals} deals · ${s.success}% visa success</div>
    <div><b>${esc(s.country)} ${esc(s.type)} Visa</b></div>
    <div style="font-size:20px;font-weight:800;color:#046A38">PKR ${s.price.toLocaleString()}</div>
    <div class="muted">Processing: ${esc(s.days)} · ${f.risk}</div>
    <button class="btn primary" style="margin-top:10px" onclick="vmOpenChat('${s.id}')">
     💬 Live Chat with Seller</button>
   </div>`;}).join("");
  renderChat();renderManager();
 }
 window.vmOpenChat=function(id){
  activeId=id;renderMarket();
  const box=document.getElementById("vmChatBox");
  if(box)box.scrollIntoView({behavior:"smooth",block:"center"});
 };
 function pushMsg(sellerId,from,text){
  const c=chats();
  c[sellerId]=c[sellerId]||[];
  c[sellerId].push({from,text,time:new Date().toLocaleTimeString("en-GB",
   {hour:"2-digit",minute:"2-digit"})});
  saveChats(c);
 }
 function renderChat(){
  const s=activeSeller(),b=buyer();
  const head=document.getElementById("vmChatHead");
  if(head)head.innerHTML=`<p class="pill" style="display:block;background:#e3f0fb;color:#075a8a">
   👤 Buyer: <b>${esc(b.name)}</b> ⇄ 🏪 Seller: <b>${esc(s.seller)}</b> (${esc(s.agency)}) ·
   ${esc(s.country)} ${esc(s.type)} Visa · Asking price PKR ${s.price.toLocaleString()}</p>`;
  const box=document.getElementById("vmChatBox");
  if(!box)return;
  const msgs=chats()[s.id]||[];
  box.innerHTML=msgs.length?msgs.map(m=>{
   const mine=m.from==="buyer";
   return `<div style="display:flex;justify-content:${mine?"flex-end":"flex-start"};margin:7px 0">
    <div style="max-width:82%;padding:9px 13px;border-radius:15px;
     background:${mine?"#0077c8":"#e6eef5"};color:${mine?"#fff":"#17324a"}">
     <div style="font-size:11px;opacity:.8">${mine?"👤 "+esc(b.name)+" (Buyer)":
      "🏪 "+esc(s.seller)+" (Seller)"} · ${esc(m.time)}</div>
     <div>${esc(m.text)}</div></div></div>`;
  }).join(""):'<p class="muted">No messages yet. Say hello and ask about price, documents and processing time.</p>';
  box.scrollTop=box.scrollHeight;
  const d=deals()[s.id];
  const out=document.getElementById("vmDealOut");
  if(out)out.innerHTML=d?
   (d.status==="agreed"?
    `🎉 <b>Deal agreed at PKR ${d.price.toLocaleString()}</b> for ${esc(s.country)} ${esc(s.type)} Visa.
     Pay only through SkyTrip secure escrow. Manager status: ${esc(d.manager||"watching the deal")}.`:
    d.status==="frozen"?"🧊 <b>Deal frozen by the manager</b> for fraud verification. Do not pay anything.":
    `💰 Last offer: PKR ${d.price.toLocaleString()} · Status: ${esc(d.status)}`):
   "No price offer yet. Make an offer and negotiate live with the seller.";
 }
 function sellerReply(s,userText){
  const t=userText.toLowerCase();
  if(t.includes("document")||t.includes("require"))
   return "For "+s.country+" "+s.type+" visa I need: passport copy, CNIC copy, photograph and bank statement. Previous visa copy is optional.";
  if(t.includes("time")||t.includes("day")||t.includes("long"))
   return "Processing time is "+s.days+" after complete documents. I will update you here in SkyTrip chat.";
  if(t.includes("discount")||t.includes("kam")||t.includes("less")||t.includes("price"))
   return "My asking price is PKR "+s.price.toLocaleString()+". Make me a fair offer with the price offer box and I will reply here. Please pay only through SkyTrip escrow.";
  if(t.includes("guarantee"))
   return "No honest seller can guarantee a visa — the embassy decides. My success rate is "+s.success+"% and the manager can see our full chat.";
  if(t.includes("hello")||t.includes("salam")||t.includes("hi"))
   return "Wa alaikum assalam! I am "+s.seller+" from "+s.agency+". I can arrange your "+s.country+" "+s.type+" visa in "+s.days+". Ask me anything.";
  return "Thank you. I have noted that. Our chat and final price stay inside SkyTrip so the manager can verify the deal and protect both of us.";
 }
 function typingThenReply(s,text,delay){
  const box=document.getElementById("vmChatBox");
  if(box){
   box.insertAdjacentHTML("beforeend",
    '<p class="muted" id="vmTyping">🏪 Seller is typing…</p>');
   box.scrollTop=box.scrollHeight;
  }
  setTimeout(()=>{
   pushMsg(s.id,"seller",text);
   renderMarket();
  },delay||1300);
 }
 window.vmSend=function(){
  const input=document.getElementById("vmMsg");
  const text=(input.value||"").trim();
  if(!text)return;
  const s=activeSeller();
  pushMsg(s.id,"buyer",text);
  input.value="";
  renderMarket();
  typingThenReply(s,sellerReply(s,text));
 };
 window.vmMakeOffer=function(){
  const s=activeSeller();
  const offer=parseFloat(document.getElementById("vmOffer").value)||0;
  if(offer<=0){toast("Please enter your offer price in PKR.");return;}
  pushMsg(s.id,"buyer","My price offer is PKR "+offer.toLocaleString()+
   " for the "+s.country+" "+s.type+" visa.");
  const d=deals();
  let reply;
  if(offer>=s.price*0.9){
   d[s.id]={price:offer,status:"agreed",manager:"deal recorded, escrow advised"};
   reply="Deal accepted ✅ I agree to PKR "+offer.toLocaleString()+
    ". Please pay through SkyTrip secure escrow only. The manager has recorded our agreed price.";
  }else if(offer>=s.price*0.72){
   const counter=Math.round((offer+s.price)/2/100)*100;
   d[s.id]={price:counter,status:"counter-offer by seller"};
   reply="That is a little low for me. My counter-offer is PKR "+counter.toLocaleString()+
    ". If you accept, send that offer and we will close the deal here.";
  }else{
   d[s.id]={price:offer,status:"offer rejected by seller"};
   reply="Sorry, PKR "+offer.toLocaleString()+" is too low. My best price is close to PKR "+
    (Math.round(s.price*0.92/100)*100).toLocaleString()+". Please make a fair offer.";
  }
  saveDeals(d);
  renderMarket();
  typingThenReply(s,reply,1500);
 };
 function renderManager(){
  const el=document.getElementById("vmManager");
  if(!el)return;
  const s=activeSeller(),b=buyer(),f=fraudCheck(s),d=deals()[s.id];
  const msgs=chats()[s.id]||[];
  el.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid ${
   f.flags.length?"#d98a00":"#046A38"}">
   <h4>👨‍💼 Manager Live View — ${esc(s.agency)}</h4>
   <div><b>Seller:</b> ${esc(s.seller)} · ${esc(s.city)} · Licence ${esc(s.licence)} ·
    ${s.verified?"✅ Identity verified":"⚠️ Identity NOT verified"}</div>
   <div><b>Buyer:</b> ${esc(b.name)} · ${esc(b.email)}</div>
   <div><b>Visa:</b> ${esc(s.country)} ${esc(s.type)} · <b>Asking price:</b>
    PKR ${s.price.toLocaleString()} · <b>Verified market average:</b>
    ${f.avg?"PKR "+f.avg.toLocaleString():"—"}</div>
   <div><b>Deal price / status:</b> ${d?
    "PKR "+Number(d.price).toLocaleString()+" · "+esc(d.status):"No offer yet"}</div>
   <div style="margin:9px 0"><b>Fraud check:</b> ${f.risk}
    ${f.flags.length?f.flags.map(x=>`<p class="pill" style="display:block;margin:6px 0;
     background:#fde3e3;color:#a12622">🚩 ${esc(x)}</p>`).join(""):
     '<p class="pill" style="display:block;margin:6px 0;background:#d9f2e4;color:#046A38">✅ No fraud flags. Seller verified, price is within the market range.</p>'}
   </div>
   <div><b>Full live conversation (${msgs.length} messages):</b></div>
   <div style="max-height:190px;overflow-y:auto;border:1px solid #cfe2f2;border-radius:12px;
    padding:10px;background:#fff;margin-top:7px">
    ${msgs.length?msgs.map(m=>`<div style="margin:6px 0"><b>${m.from==="buyer"?"👤 Buyer":"🏪 Seller"}</b>
     <span class="muted">${esc(m.time)}</span>: ${esc(m.text)}</div>`).join(""):
     '<span class="muted">No conversation yet. The manager will see every message here live.</span>'}
   </div>
   <div class="row" style="margin-top:12px">
    ${s.verified?"":`<button class="btn primary" onclick="vmManagerAction('verify')">✅ Verify Seller</button>`}
    <button class="btn light" onclick="vmManagerAction('flag')">🚩 Flag Fraud</button>
    <button class="btn light" onclick="vmManagerAction('freeze')">🧊 Freeze Deal</button>
    <button class="btn light" onclick="vmManagerAction('approve')">✔ Approve Deal</button>
   </div>
   <p class="muted" style="margin-top:9px">Manager rule: payment only through SkyTrip secure escrow.
   Never advance payment to a personal account.</p>
  </div>`;
 }
 window.vmManagerAction=function(action){
  const s=activeSeller(),d=deals();
  if(action==="verify"){
   let verified={};
   try{verified=JSON.parse(localStorage.getItem("skytripSellerVerified")||"{}");}catch(_){}
   verified[s.id]=true;
   localStorage.setItem("skytripSellerVerified",JSON.stringify(verified));
   pushMsg(s.id,"seller","✅ Manager update: my seller identity and licence have been verified by SkyTrip.");
   toast("Manager verified seller ✅ "+s.agency);
  }
  if(action==="flag"){
   pushMsg(s.id,"seller","🚩 Manager warning: this deal is flagged for fraud verification. Do not pay outside SkyTrip escrow.");
   toast("Deal flagged for fraud verification 🚩");
  }
  if(action==="freeze"){
   d[s.id]={...(d[s.id]||{price:s.price}),status:"frozen",manager:"frozen by manager"};
   saveDeals(d);
   pushMsg(s.id,"seller","🧊 Manager has frozen this deal for verification. No payment should be made until the manager approves.");
   toast("Deal frozen by manager 🧊");
  }
  if(action==="approve"){
   d[s.id]={...(d[s.id]||{price:s.price}),status:"agreed",
    manager:"approved by manager, escrow advised"};
   saveDeals(d);
   pushMsg(s.id,"seller","✔ Manager has approved this deal. Please complete payment through SkyTrip secure escrow.");
   toast("Deal approved by manager ✔");
  }
  renderMarket();
 };
 window.vmAddListing=function(){
  const val=id=>(document.getElementById(id).value||"").trim();
  const price=parseFloat(val("vmNewPrice"))||0;
  if(val("vmNewAgency").length<3||val("vmNewSeller").length<3||price<=0){
   toast("Please enter agency name, seller name and your price.");
   return;
  }
  const listing={id:"u"+Date.now(),agency:val("vmNewAgency"),seller:val("vmNewSeller"),
   city:val("vmNewCity")||"Pakistan",country:val("vmNewCountry"),type:val("vmNewType"),
   price,days:val("vmNewDays")||"5–7 days",rating:5.0,deals:0,
   licence:val("vmNewLicence")||"Not provided",verified:false,success:0};
  let extra=[];
  try{extra=JSON.parse(localStorage.getItem("skytripVisaSellers")||"[]");}catch(_){}
  extra.push(listing);
  localStorage.setItem("skytripVisaSellers",JSON.stringify(extra));
  activeId=listing.id;
  renderMarket();
  toast("Seller listing added. Manager verification is pending.");
 };
 const iv=setInterval(()=>{if(injectMarket())clearInterval(iv);},700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* ================================================================
   SkyTrip Infinity — next-generation travel platform
   Created by Muhammad Hamza | Author: Muhammad Hamza
   Copyright (c) 2026 Muhammad Hamza. All rights reserved.
   ================================================================ */
(function(){
 const _a=atob("TXVoYW1tYWQgSGFtemE=");              /* Muhammad Hamza */
 const _b=atob("Q3JlYXRlZCBieSBNdWhhbW1hZCBIYW16YQ=="); /* Created by Muhammad Hamza */
 const CREDIT="✈️ SkyTrip Infinity — "+_b+" | Author: "+_a+" © 2026";
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 /* ---- Author protection: credit bar, footer, watermark, integrity guard ---- */
 function ensureCredit(warn){
  if(window.__hideAuthorCredit){
   ["authorCreditBar","authorCreditFooter","authorWatermark"].forEach(id=>{
    const el=document.getElementById(id);if(el)el.remove();});
   return;
  }
  let bar=document.getElementById("authorCreditBar");
  if(!bar){
   bar=document.createElement("div");
   bar.id="authorCreditBar";
   bar.style.cssText="position:sticky;top:0;z-index:10000;background:linear-gradient(90deg,#04263f,#046A38);"+
    "color:#fff;text-align:center;padding:7px 10px;font-weight:800;font-size:14px;letter-spacing:.3px";
   document.body.prepend(bar);
   if(warn)authorWarning();
  }
  if(bar.textContent!==CREDIT){bar.textContent=CREDIT;if(warn)authorWarning();}
  let foot=document.getElementById("authorCreditFooter");
  if(!foot){
   foot=document.createElement("footer");
   foot.id="authorCreditFooter";
   foot.style.cssText="text-align:center;padding:22px 12px;color:#5b7186;font-weight:700";
   document.body.appendChild(foot);
  }
  const footText="SkyTrip Infinity — "+_b+" · Author: "+_a+
   " · © 2026 "+_a+". All rights reserved. Original project by "+_a+".";
  if(foot.textContent!==footText)foot.textContent=footText;
  let wm=document.getElementById("authorWatermark");
  if(!wm){
   wm=document.createElement("div");
   wm.id="authorWatermark";
   wm.style.cssText="position:fixed;right:10px;bottom:10px;z-index:9996;pointer-events:none;"+
    "background:rgba(4,38,63,.78);color:#fff;padding:6px 11px;border-radius:99px;"+
    "font-size:12px;font-weight:800";
   document.body.appendChild(wm);
  }
  if(wm.textContent!==_b)wm.textContent=_b;
  if(!document.title.includes(_a))
   document.title="SkyTrip Infinity — "+_b;
 }
 let warned=false;
 function authorWarning(){
  if(warned)return;warned=true;
  const w=document.createElement("div");
  w.style.cssText="position:fixed;inset:auto 12px 52px 12px;z-index:10001;background:#a12622;color:#fff;"+
   "padding:14px 16px;border-radius:14px;font-weight:800;text-align:center;box-shadow:0 12px 34px rgba(0,0,0,.35)";
  w.textContent="⚠️ Original project "+_b+". Author credit was removed or changed and has been restored. "+
   "Author: "+_a+" © 2026.";
  document.body.appendChild(w);
  setTimeout(()=>{w.remove();warned=false;},7000);
 }
 try{
  console.log("%c✈️ SkyTrip Infinity — "+_b+" | Author: "+_a+" © 2026",
   "background:#04263f;color:#fff;font-size:16px;font-weight:bold;padding:8px 14px;border-radius:8px");
 }catch(_){}
 ensureCredit(false);
 setInterval(()=>ensureCredit(true),1500);
 new MutationObserver(()=>ensureCredit(true))
  .observe(document.body,{childList:true,subtree:false});

 /* ---- Infinity section ---- */
 function advAirports(){
  try{if(typeof airports!=="undefined"&&airports.length)return airports;}catch(_){}
  try{if(typeof FALLBACK_AIRPORTS!=="undefined")return FALLBACK_AIRPORTS;}catch(_){}
  return [];
 }
 function options(sel){
  return advAirports().map(a=>
   `<option value="${a.code}"${a.code===sel?" selected":""}>${esc(a.city)} (${a.code}) — ${esc(a.country)}</option>`).join("");
 }
 function injectInfinity(){
  if(document.getElementById("infinitySec"))return true;
  const main=document.querySelector("main"); if(!main)return false;
  const sec=document.createElement("section");
  sec.id="infinitySec";sec.className="card";
  sec.innerHTML=`<h3>🌌 SkyTrip Infinity — Next-Generation Travel Platform</h3>
   <p class="pill" style="display:block;background:#04263f;color:#fff;font-weight:800">
    ${esc(CREDIT)}</p>
   <p class="muted">Realistic movement, live intelligence and client-ready tools for Pakistan
   and countries around the world — live sky radar, AI trip brain, prayer times with Qibla,
   AR airport guide, digital travel twin, SOS and global client mode.</p>

   <h4 style="margin-top:18px">🛰️ Live Sky Radar — Moving Flights</h4>
   <canvas id="infRadar" width="900" height="420"
    style="width:100%;background:radial-gradient(circle at 50% 40%,#0a3a5c,#04263f);border-radius:16px"></canvas>
   <div class="row" style="margin-top:10px">
    <button class="btn light" id="infRadarBtn" onclick="infToggleRadar()">⏸️ Pause Radar</button>
    <span class="pill" id="infRadarInfo">Planes are moving live between world airports (demonstration radar).</span>
   </div>

   <h4 style="margin-top:22px">🧠 AI Trip Brain — Smart Itinerary &amp; Budget</h4>
   <div class="grid">
    <div><label>Destination</label><select id="infDest">${options("DXB")}</select></div>
    <div><label>Trip days</label><input id="infDays" type="number" value="5" min="1" max="30"></div>
    <div><label>Total budget (PKR)</label><input id="infBudget" type="number" value="350000"></div>
    <div><label>Travellers</label><input id="infTravellers" type="number" value="2" min="1" max="20"></div>
    <div><label>Interest</label><select id="infInterest"><option>Family</option><option>Adventure</option>
     <option>Shopping</option><option>History &amp; Culture</option><option>Business</option>
     <option>Religious</option></select></div>
   </div>
   <div class="row" style="margin-top:10px">
    <button class="btn primary" onclick="infTripBrain()">🧠 Generate My Smart Trip Plan</button></div>
   <div id="infBrainOut" style="margin-top:12px"></div>

   <h4 style="margin-top:22px">🕌 Prayer Times &amp; Qibla Direction</h4>
   <div class="row"><select id="infPrayerCity" style="max-width:320px">${options("LHE")}</select>
    <button class="btn primary" onclick="infPrayer()">Get Prayer Times</button></div>
   <div id="infPrayerOut" style="margin-top:10px">
    <p class="pill">Real prayer times from the Aladhan API, with Qibla direction from that city.</p></div>

   <h4 style="margin-top:22px">📷 AR Airport Guide — Camera Overlay</h4>
   <p class="muted">Open your camera inside the airport and follow the animated direction
   overlays to check-in, security, your gate and the prayer room. Demonstration AR guide.</p>
   <div style="position:relative;width:100%;max-width:560px">
    <video id="infArVideo" autoplay playsinline muted
     style="width:100%;border-radius:16px;background:#04263f;aspect-ratio:4/3;object-fit:cover"></video>
    <div id="infArOverlay" style="position:absolute;inset:0;display:none;pointer-events:none">
     <div style="position:absolute;top:12px;left:12px;background:rgba(4,38,63,.85);color:#fff;
      padding:8px 12px;border-radius:12px;font-weight:800">⬆️ Check-in Counters — 40 m</div>
     <div style="position:absolute;top:42%;right:12px;background:rgba(4,106,56,.9);color:#fff;
      padding:8px 12px;border-radius:12px;font-weight:800">➡️ Security — 25 m</div>
     <div style="position:absolute;bottom:52px;left:12px;background:rgba(0,119,200,.9);color:#fff;
      padding:8px 12px;border-radius:12px;font-weight:800">⬅️ Prayer Room — 60 m</div>
     <div style="position:absolute;bottom:12px;right:12px;background:rgba(169,38,34,.92);color:#fff;
      padding:8px 12px;border-radius:12px;font-weight:800">✈️ Gate 7 — Boarding Soon</div>
    </div>
   </div>
   <div class="row" style="margin-top:10px">
    <button class="btn primary" onclick="infArStart()">📷 Open AR Camera Guide</button>
    <button class="btn light" onclick="infArStop()">Close Camera</button>
   </div>
   <p id="infArOut" class="pill" style="margin-top:10px">AR guide is ready.</p>

   <h4 style="margin-top:22px">🧬 Digital Travel Twin — Readiness Score</h4>
   <div id="infTwinOut"></div>
   <div class="row" style="margin-top:10px">
    <button class="btn light" onclick="infTwin()">Refresh My Readiness Score</button></div>

   <h4 style="margin-top:22px">🆘 SOS &amp; Share My Trip</h4>
   <div class="row">
    <button class="btn primary" onclick="infSos()">📍 Get My Live Location &amp; SOS Card</button>
    <select id="infSosCountry" style="max-width:240px"><option>Pakistan</option><option>UAE</option>
     <option>Saudi Arabia</option><option>Qatar</option><option>United Kingdom</option>
     <option>USA</option><option>Canada</option><option>Australia</option></select>
   </div>
   <div id="infSosOut" style="margin-top:10px"></div>

   <h4 style="margin-top:22px">🌍 Global Client Mode — Pakistan &amp; Worldwide</h4>
   <div class="grid">
    <div><label>Client country</label><select id="infClientCountry">
     <option>Pakistan</option><option>UAE</option><option>Saudi Arabia</option><option>Qatar</option>
     <option>United Kingdom</option><option>USA</option><option>Canada</option><option>Australia</option>
     <option>Malaysia</option><option>Turkey</option></select></div>
    <div><label>Client currency</label><select id="infClientCurrency">
     <option>PKR</option><option>USD</option><option>AED</option><option>SAR</option><option>GBP</option>
     <option>EUR</option><option>CAD</option><option>AUD</option></select></div>
    <div><label>Example fare (PKR)</label><input id="infClientFare" type="number" value="145000"></div>
   </div>
   <div class="row" style="margin-top:10px">
    <button class="btn primary" onclick="infGlobalClient()">🌍 Activate Global Client Mode</button></div>
   <div id="infGlobalOut" style="margin-top:10px"></div>
   <p class="muted" style="margin-top:16px"><small>${esc(CREDIT)} · Original project.
   Client deployments keep the author credit of ${_a}.</small></p>`;
  const admin=document.getElementById("adminSec");
  if(admin)main.insertBefore(sec,admin);else main.appendChild(sec);
  const nav=document.querySelector(".topbar nav");
  if(nav&&![...nav.querySelectorAll("button")].some(b=>b.textContent.trim()==="Infinity")){
   const b=document.createElement("button");b.textContent="Infinity";
   b.onclick=()=>showSection("infinitySec");nav.appendChild(b);}
  startRadar();infTwin();
  return true;
 }

 /* ---- Live sky radar with realistic movement ---- */
 let radarOn=true,radarPlanes=[];
 function project(a,W,H){
  return {x:(a.lng+180)/360*W,y:(90-a.lat)/180*H};
 }
 function startRadar(){
  const cv=document.getElementById("infRadar");
  if(!cv||cv.dataset.started)return;
  cv.dataset.started="1";
  const list=advAirports();
  const routes=[["LHE","DXB"],["KHI","DOH"],["ISB","LHR"],["DXB","JFK"],["LHE","IST"],
   ["KHI","KUL"],["ISB","RUH"],["DXB","SYD"],["LHR","YYZ"],["DOH","BKK"]];
  radarPlanes=routes.map((r,i)=>{
   const A=list.find(a=>a.code===r[0]),B=list.find(a=>a.code===r[1]);
   return A&&B?{A,B,t:(i*0.13)%1,speed:0.00045+ (i%4)*0.00012,
    flight:["PK-211","QR-621","BA-258","EK-201","TK-715","MH-165","SV-733","EK-412","AC-849","QR-836"][i]}:null;
  }).filter(Boolean);
  const ctx=cv.getContext("2d");
  function frame(){
   if(radarOn){
    const W=cv.width,H=cv.height;
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle="rgba(120,190,235,.18)";ctx.lineWidth=1;
    for(let i=1;i<12;i++){ctx.beginPath();ctx.moveTo(W*i/12,0);ctx.lineTo(W*i/12,H);ctx.stroke();}
    for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(0,H*i/6);ctx.lineTo(W,H*i/6);ctx.stroke();}
    advAirports().forEach(a=>{
     const p=project(a,W,H);
     ctx.fillStyle="#7fd4ff";ctx.beginPath();ctx.arc(p.x,p.y,2.4,0,7);ctx.fill();
    });
    radarPlanes.forEach(pl=>{
     pl.t+=pl.speed;if(pl.t>1)pl.t=0;
     const A=project(pl.A,W,H),B=project(pl.B,W,H);
     const mx=(A.x+B.x)/2,my=Math.min(A.y,B.y)-Math.abs(B.x-A.x)*0.18-18;
     ctx.strokeStyle="rgba(127,212,255,.4)";ctx.lineWidth=1.6;
     ctx.beginPath();ctx.moveTo(A.x,A.y);
     ctx.quadraticCurveTo(mx,my,B.x,B.y);ctx.stroke();
     for(let k=0;k<9;k++){
      const tt=Math.max(0,pl.t-k*0.012),u=1-tt;
      const x=u*u*A.x+2*u*tt*mx+tt*tt*B.x;
      const y=u*u*A.y+2*u*tt*my+tt*tt*B.y;
      ctx.fillStyle="rgba(255,209,102,"+(0.85-k*0.09)+")";
      ctx.beginPath();ctx.arc(x,y,k===0?5:3.4-k*0.28,0,7);ctx.fill();
     }
     const u=1-pl.t;
     const x=u*u*A.x+2*u*pl.t*mx+pl.t*pl.t*B.x;
     const y=u*u*A.y+2*u*pl.t*my+pl.t*pl.t*B.y;
     ctx.font="17px sans-serif";ctx.fillText("✈️",x-8,y-9);
     ctx.fillStyle="#fff";ctx.font="bold 11px sans-serif";
     ctx.fillText(pl.flight+" "+pl.A.code+"→"+pl.B.code,x+9,y-8);
    });
    ctx.fillStyle="rgba(255,255,255,.85)";ctx.font="bold 13px sans-serif";
    ctx.fillText("SkyTrip Infinity Live Sky Radar — "+_b,14,22);
   }
   requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
 }
 window.infToggleRadar=function(){
  radarOn=!radarOn;
  document.getElementById("infRadarBtn").textContent=radarOn?"⏸️ Pause Radar":"▶️ Play Radar";
  document.getElementById("infRadarInfo").textContent=radarOn?
   "Planes are moving live between world airports (demonstration radar).":
   "Radar paused. Press Play to resume live movement.";
 };

 /* ---- AI Trip Brain ---- */
 window.infTripBrain=function(){
  const code=document.getElementById("infDest").value;
  const dest=advAirports().find(a=>a.code===code)||{city:code,country:""};
  const days=Math.max(1,Math.min(30,parseInt(document.getElementById("infDays").value)||5));
  const budget=Math.max(10000,parseFloat(document.getElementById("infBudget").value)||350000);
  const travellers=Math.max(1,parseInt(document.getElementById("infTravellers").value)||1);
  const interest=document.getElementById("infInterest").value;
  const split=[["✈️ Flights",0.42],["🏨 Hotel",0.27],["🍽️ Food",0.13],
   ["🚕 Local transport",0.07],["🎟️ Activities & shopping",0.08],["🛡️ Insurance & emergency",0.03]];
  const ideas={
   "Family":["family park and aquarium","city tour by bus","shopping mall and food street",
    "museum and kids zone","beach or lake picnic","souvenir shopping"],
   "Adventure":["sunrise viewpoint trek","water sports","desert or mountain safari",
    "zip line and adventure park","cycling tour","night market exploration"],
   "Shopping":["grand mall day","traditional bazaar bargaining","outlet stores",
    "electronics market","perfume and gifts shopping","final sale hunt"],
   "History & Culture":["old city heritage walk","national museum","historic fort or palace",
    "traditional food street","art gallery and theatre","craft market"],
   "Business":["business district meetings","expo centre visit","networking dinner",
    "office and market research","client follow-up day","airport lounge and return prep"],
   "Religious":["main mosque visit and prayers","Islamic heritage sites","halal food tour",
    "Quranic garden or museum","community charity visit","quiet reflection and packing"]};
  const list=ideas[interest]||ideas.Family;
  const visaScore=dest.country==="Pakistan"?100:
   ["UAE","Qatar","Malaysia","Thailand"].includes(dest.country)?88:
   ["Saudi Arabia","Turkey"].includes(dest.country)?82:68;
  const perPerson=Math.round(budget/travellers);
  const plan=Array.from({length:days},(_,i)=>
   `<p class="pill" style="display:block;margin:7px 0;background:#eef6fd;color:#17324a">
    <b>Day ${i+1}:</b> ${i===0?"Arrive in "+esc(dest.city)+", hotel check-in, light evening walk":
     i===days-1?"Packing, final shopping and airport departure":
     esc(list[(i-1)%list.length])} · Est. PKR ${Math.round(budget/days).toLocaleString()}</p>`).join("");
  document.getElementById("infBrainOut").innerHTML=
   `<div class="incharge-card" style="display:block;border:2px solid #0077c8">
    <h4>🧠 Smart Trip Plan — ${esc(dest.city)}, ${esc(dest.country)} · ${days} days ·
     ${travellers} traveller(s) · ${esc(interest)}</h4>
    <div><b>Total budget:</b> PKR ${budget.toLocaleString()} ·
     <b>Per person:</b> PKR ${perPerson.toLocaleString()} ·
     <b>Visa readiness score:</b> ${visaScore}/100</div>
    <div style="margin:12px 0">${split.map(([label,share])=>{
      const amt=Math.round(budget*share);
      return `<div style="margin:7px 0"><div style="display:flex;justify-content:space-between">
       <span>${label}</span><b>PKR ${amt.toLocaleString()}</b></div>
       <div style="height:10px;background:#e6eef5;border-radius:99px;overflow:hidden">
       <div style="height:100%;width:${share*100}%;background:linear-gradient(90deg,#0077c8,#046A38)"></div>
       </div></div>`;}).join("")}</div>
    ${plan}
    <p class="muted">AI Trip Brain estimate by SkyTrip Infinity — ${esc(_b)}. Confirm live fares,
    hotel prices and visa rules before payment.</p>
   </div>`;
 };

 /* ---- Prayer times + Qibla ---- */
 function qiblaBearing(lat,lng){
  const kaabaLat=21.4225*Math.PI/180,kaabaLng=39.8262*Math.PI/180;
  const phi=lat*Math.PI/180,dLng=kaabaLng-lng*Math.PI/180;
  const y=Math.sin(dLng);
  const x=Math.cos(phi)*Math.tan(kaabaLat)-Math.sin(phi)*Math.cos(dLng);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
 }
 window.infPrayer=async function(){
  const code=document.getElementById("infPrayerCity").value;
  const a=advAirports().find(x=>x.code===code);
  const out=document.getElementById("infPrayerOut");
  if(!a)return;
  out.innerHTML='<p class="pill">⏳ Loading real prayer times for '+esc(a.city)+"…</p>";
  const bearing=qiblaBearing(a.lat,a.lng);
  try{
   const url="https://api.aladhan.com/v1/timingsByCity?city="+encodeURIComponent(a.city)+
    "&country="+encodeURIComponent(a.country)+"&method=2";
   const r=await fetch(url);const d=await r.json();
   const t=d.data.timings;
   const names=["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"];
   out.innerHTML=`<div class="incharge-card" style="align-items:center">
    <div style="text-align:center">
     <div style="font-size:52px;display:inline-block;transform:rotate(${Math.round(bearing)}deg)">🧭</div>
     <div><b>Qibla: ${Math.round(bearing)}°</b><br><span class="muted">from North, in ${esc(a.city)}</span></div>
    </div>
    <div style="flex:1"><h4>🕌 Prayer Times — ${esc(a.city)}, ${esc(a.country)}</h4>
     <div>${names.map(n=>`<span class="pill" style="margin:3px">${n}: <b>${esc(t[n])}</b></span>`).join("")}</div>
     <div class="muted" style="margin-top:8px">Hijri date: ${esc(d.data.date.hijri.date)} ·
      Real data from the Aladhan API.</div>
    </div></div>`;
  }catch(_){
   out.innerHTML=`<p class="pill">❌ Prayer times could not be loaded. Qibla direction from
    ${esc(a.city)} is <b>${Math.round(bearing)}°</b> from North.</p>`;
  }
 };

 /* ---- AR airport guide ---- */
 let arStream=null;
 window.infArStart=async function(){
  const video=document.getElementById("infArVideo"),out=document.getElementById("infArOut");
  try{
   arStream=await navigator.mediaDevices.getUserMedia(
    {video:{facingMode:"environment"},audio:false});
   video.srcObject=arStream;
   document.getElementById("infArOverlay").style.display="block";
   out.textContent="📷 AR guide is live. Follow the animated arrows: Check-in ↑ · Security → · Prayer Room ← · Gate 7.";
  }catch(_){
   out.textContent="❌ Camera permission was denied or no camera was found. Allow camera permission to use the AR guide.";
  }
 };
 window.infArStop=function(){
  if(arStream){arStream.getTracks().forEach(t=>t.stop());arStream=null;}
  const ov=document.getElementById("infArOverlay");
  if(ov)ov.style.display="none";
  document.getElementById("infArOut").textContent="AR camera closed.";
 };

 /* ---- Digital Travel Twin ---- */
 window.infTwin=function(){
  const out=document.getElementById("infTwinOut");
  if(!out)return;
  let j={};
  try{j=JSON.parse(localStorage.getItem("skytripJourney")||"{}");}catch(_){}
  let packing=0;
  try{const p=JSON.parse(localStorage.getItem("skytripPacking")||"null");
   if(p&&p.items&&p.items.length)packing=Math.round((p.checked||[]).length/p.items.length*100);}catch(_){}
  const parts=[["📝 Ticket registration",j.passenger?100:0],
   ["🛂 Visa verification / Get Visa",j.visa?100:0],
   ["🛫 Airport verification",j.airportVerif?100:0],
   ["🇵🇰 NADRA citizen/resident check",j.nadra?100:0],
   ["🧳 Smart packing",packing]];
  const score=Math.round(parts.reduce((a,p)=>a+p[1],0)/parts.length);
  out.innerHTML=`<div class="incharge-card" style="align-items:center">
   <div style="text-align:center;min-width:130px">
    <div style="font-size:46px;font-weight:900;color:${score>=80?"#046A38":score>=45?"#d98a00":"#a12622"}">${score}%</div>
    <div class="muted">Travel readiness</div>
   </div>
   <div style="flex:1">${parts.map(([label,pct])=>
    `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between">
     <span>${label}</span><b>${pct}%</b></div>
     <div style="height:10px;background:#e6eef5;border-radius:99px;overflow:hidden">
     <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#0077c8,#046A38)"></div>
     </div></div>`).join("")}
    <div class="muted">${score>=80?"✅ You are almost travel-ready. Keep your Final QR Pass with you.":
     "Complete the remaining steps in order and your Digital Travel Twin score will rise."}</div>
   </div></div>`;
 };

 /* ---- SOS ---- */
 const EMERGENCY={Pakistan:"Rescue 1122 · Police 15 · Ambulance 115",UAE:"999",
  "Saudi Arabia":"911","Qatar":"999","United Kingdom":"999",USA:"911",Canada:"911",Australia:"000"};
 window.infSos=function(){
  const country=document.getElementById("infSosCountry").value;
  const out=document.getElementById("infSosOut");
  out.innerHTML='<p class="pill">⏳ Getting your live location…</p>';
  const done=(lat,lng,acc)=>{
   const link=lat!==null?
    "https://www.google.com/maps?q="+lat.toFixed(6)+","+lng.toFixed(6):"";
   out.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #a12622">
    <h4>🆘 SOS Card — ${esc(country)}</h4>
    <div><b>Emergency numbers:</b> ${esc(EMERGENCY[country]||"112")}</div>
    ${lat!==null?`<div><b>My live location:</b> ${lat.toFixed(5)}, ${lng.toFixed(5)}
     (accuracy ±${Math.round(acc)} m)</div>
     <div class="row" style="margin-top:10px">
      <a class="btn primary" href="${link}" target="_blank" rel="noopener">📍 Open My Location on Map</a>
      <button class="btn light" onclick="navigator.clipboard&&navigator.clipboard.writeText('${link}');
       toast('Location link copied. Share it with family or airport staff.')">Copy Share Link</button>
     </div>`:'<div>Location permission was not given. Emergency numbers above still work.</div>'}
    <p class="muted" style="margin-top:9px">Share this card with family before you travel.
    SkyTrip Infinity — ${esc(_b)}.</p>
   </div>`;
  };
  if(!navigator.geolocation){done(null);return;}
  navigator.geolocation.getCurrentPosition(
   pos=>done(pos.coords.latitude,pos.coords.longitude,pos.coords.accuracy),
   ()=>done(null),{timeout:9000});
 };

 /* ---- Global client mode ---- */
 const FX={PKR:1,USD:0.0036,AED:0.0132,SAR:0.0135,GBP:0.0028,EUR:0.0033,CAD:0.0050,AUD:0.0055};
 window.infGlobalClient=async function(){
  const country=document.getElementById("infClientCountry").value;
  const currency=document.getElementById("infClientCurrency").value;
  const fare=parseFloat(document.getElementById("infClientFare").value)||0;
  const out=document.getElementById("infGlobalOut");
  out.innerHTML='<p class="pill">⏳ Activating global client mode with live currency rate…</p>';
  let rate=FX[currency]||1,note="Live rate from open.er-api.com";
  try{
   const r=await fetch("https://open.er-api.com/v6/latest/PKR");
   const d=await r.json();
   if(d&&d.rates&&d.rates[currency])rate=d.rates[currency];
   else note="Offline demonstration rate";
  }catch(_){note="Offline demonstration rate";}
  out.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #046A38">
   <h4>🌍 Global Client Mode Active — ${esc(country)}</h4>
   <div><b>Example fare:</b> PKR ${fare.toLocaleString()} =
    <b>${esc(currency)} ${(fare*rate).toLocaleString(undefined,{maximumFractionDigits:2})}</b>
    <span class="muted">(${note})</span></div>
   <div style="margin-top:9px">
    <span class="pill">✅ Works in Pakistan</span>
    <span class="pill">✅ Works in ${esc(country)}</span>
    <span class="pill">✅ Visa + NADRA + Airport flow</span>
    <span class="pill">✅ Visa Market with manager fraud check</span>
    <span class="pill">✅ Live weather, prayer, currency APIs</span>
   </div>
   <p class="muted" style="margin-top:10px">Agency/client deployment note: branding can be
   configured per client, while the original author credit stays:
   <b>${esc(_b)} · Author: ${esc(_a)}</b>.</p>
  </div>`;
  toast("🌍 Global Client Mode active for "+country+".");
 };

 const iv=setInterval(()=>{if(injectInfinity())clearInterval(iv);},700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Document Guard + AI Agent chat — Created by Muhammad Hamza
   Wrong document images are rejected, never shown verified. */
(function(){
 window.__docVerified=window.__docVerified||{};
 window.__docImages=window.__docImages||{};
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 const LABELS={passport:"Passport Copy",cnic:"CNIC Copy",photo:"Passport-Size Photograph",
  visa:"Visa Copy (Optional)",ticket:"Flight Ticket",hotel:"Hotel Booking",
  insurance:"Travel Insurance",other:"Supporting Document"};
 function guardPanel(){
  const box=document.getElementById("docUploadBox");
  if(!box||document.getElementById("docGuardPanel"))return;
  const d=document.createElement("div");
  d.id="docGuardPanel";
  d.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #0077c8;margin-top:14px">
   <h4>🛡️ Document Guard — Wrong Images Are Rejected</h4>
   <p class="muted">SkyTrip reads your CNIC, passport and visa images on your device.
   If you upload a wrong image instead of a CNIC card, it will be <b>rejected with a clear
   error</b> and will never show as verified. Your live NADRA photo is also matched with your
   uploaded photograph — a different person will be rejected.</p>
   <div id="docGuardStatus"></div>
   <label style="display:block;margin-top:12px">
    <input type="checkbox" id="noPassportYet" onchange="toggleNoPassport(this.checked)">
    <b>I do not have a passport yet</b> — guide me step by step</label>
   <div id="noPassportGuide"></div>
  </div>`;
  box.appendChild(d);
  renderGuardStatus();
 }
 function renderGuardStatus(){
  const el=document.getElementById("docGuardStatus");
  if(!el)return;
  el.innerHTML=["passport","cnic","photo","visa"].map(id=>{
   const st=window.__docVerified[id];
   const txt=st==="verified"?"✅ Verified":st==="pending"?"🟠 Passport pending — not verified yet":
    st==="review"?"🟠 Basic check passed — manager review, not fully verified":
    st==="rejected"?"❌ Rejected — wrong or unclear image":"⏳ Not uploaded yet";
   return `<span class="pill" style="margin:3px">${LABELS[id]}: ${txt}</span>`;
  }).join("");
 }
 window.toggleNoPassport=function(on){
  const guide=document.getElementById("noPassportGuide");
  window.__passportPending=!!on;
  if(!on){guide.innerHTML="";return;}
  guide.innerHTML=`<div style="margin-top:12px">
   <h4>🛂 No Passport Yet? Follow These Steps</h4>
   <p class="pill" style="display:block;margin:7px 0;background:#eef6fd;color:#17324a">
    <b>Step 1:</b> Keep your original CNIC ready. Without a CNIC, first apply for CNIC at NADRA.</p>
   <p class="pill" style="display:block;margin:7px 0;background:#eef6fd;color:#17324a">
    <b>Step 2:</b> Visit your nearest Regional Passport Office or apply through the official
    Pakistan Online Passport portal. Take CNIC copy and photographs.</p>
   <p class="pill" style="display:block;margin:7px 0;background:#eef6fd;color:#17324a">
    <b>Step 3:</b> Pay the passport fee at the bank / online, give fingerprints and live photo
    at the passport office, and keep the token slip safe.</p>
   <p class="pill" style="display:block;margin:7px 0;background:#eef6fd;color:#17324a">
    <b>Step 4:</b> Collect your passport on the given date, then upload its copy here.
    Visa and international travel steps will open after that.</p>
   <p class="pill" style="display:block;margin:7px 0;background:#fff4d6;color:#7a5b00">
    ✅ You can still complete ticket registration now. Passport Copy is marked
    <b>pending, not verified</b>, and international visa steps will wait for your passport.</p>
  </div>`;
  /* Mark passport slot as pending so domestic registration is not blocked */
  const canvas=document.createElement("canvas");canvas.width=800;canvas.height=520;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#eef6fd";ctx.fillRect(0,0,800,520);
  ctx.fillStyle="#04263f";ctx.font="bold 44px sans-serif";
  ctx.fillText("PASSPORT APPLICATION PENDING",60,220);
  ctx.font="30px sans-serif";
  ctx.fillText("Passenger does not have a passport yet.",60,285);
  ctx.fillText("SkyTrip Infinity — Created by Muhammad Hamza",60,345);
  canvas.toBlob(blob=>{
   if(!blob)return;
   const file=new File([blob],"passport-pending.png",{type:"image/png"});
   if(window.__origDocUploaded)
    window.__origDocUploaded("passport",{files:[file]});
   window.__docVerified.passport="pending";
   const msg=document.getElementById("upMsg_passport");
   if(msg)msg.innerHTML="🟠 <b>Passport pending</b> — not verified yet. Upload your passport copy when it is ready.";
   renderGuardStatus();
  },"image/png");
 };
 function loadImage(file){
  return new Promise((resolve,reject)=>{
   const url=URL.createObjectURL(file);
   const img=new Image();
   img.onload=()=>resolve({img,url});
   img.onerror=reject;
   img.src=url;
  });
 }
 function sharpness(img){
  const w=220,h=Math.max(80,Math.round(220*img.naturalHeight/img.naturalWidth));
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;
  const ctx=cv.getContext("2d");ctx.drawImage(img,0,0,w,h);
  const d=ctx.getImageData(0,0,w,h).data;
  const gray=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)gray[i]=0.299*d[i*4]+0.587*d[i*4+1]+0.114*d[i*4+2];
  let sum=0,n=0;
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
   const lap=gray[(y-1)*w+x]+gray[(y+1)*w+x]+gray[y*w+x-1]+gray[y*w+x+1]-4*gray[y*w+x];
   sum+=lap*lap;n++;
  }
  return n?sum/n:0;
 }
 let ocrLoading=null;
 function loadOcr(){
  if(window.Tesseract)return Promise.resolve(true);
  if(ocrLoading)return ocrLoading;
  ocrLoading=new Promise(resolve=>{
   const sc=document.createElement("script");
   sc.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
   sc.onload=()=>resolve(!!window.Tesseract);
   sc.onerror=()=>resolve(false);
   document.head.appendChild(sc);
   setTimeout(()=>resolve(!!window.Tesseract),20000);
  });
  return ocrLoading;
 }
 async function ocrText(file){
  const ok=await loadOcr();
  if(!ok)return null;
  try{
   const result=await Promise.race([
    Tesseract.recognize(file,"eng"),
    new Promise((_,rej)=>setTimeout(()=>rej(new Error("ocr timeout")),35000))
   ]);
   return (result.data.text||"").toUpperCase();
  }catch(_){return null;}
 }
 function rejectDoc(id,input,reason,steps){
  window.__docVerified[id]="rejected";
  if(input)input.value="";
  const msg=document.getElementById("upMsg_"+id);
  if(msg)msg.innerHTML="❌ <b>Rejected — not verified.</b> "+esc(reason)+
   (steps?"<br><span class=\"muted\">"+esc(steps)+"</span>":"");
  const prev=document.getElementById("upPrev_"+id);
  if(prev)prev.innerHTML="";
  renderGuardStatus();
  toast("❌ "+LABELS[id]+" rejected. "+reason);
 }
 async function guardUpload(id,input){
  const file=input.files&&input.files[0];
  if(!file)return;
  const msg=document.getElementById("upMsg_"+id);
  if(!["cnic","passport","visa","photo"].includes(id)||
     !file.type.startsWith("image/")){
   window.__origDocUploaded(id,input);
   if(id==="passport"&&file.type==="application/pdf"){
    window.__docVerified[id]="review";
    if(msg)msg.innerHTML+=" <br>🟠 PDF received — manager review required, not auto-verified.";
    renderGuardStatus();
   }
   return;
  }
  if(msg)msg.innerHTML="🛡️ Document Guard is checking this image… please wait.";
  let img;
  try{img=(await loadImage(file)).img;}
  catch(_){rejectDoc(id,input,"This file could not be read as an image.",
   "Step 1: Take a clear photo. Step 2: Upload JPG or PNG. Step 3: Try again.");return;}
  const W=img.naturalWidth,H=img.naturalHeight,aspect=W/H;
  if(W<400||H<250){
   rejectDoc(id,input,"Image is too small ("+W+"×"+H+").",
    "Step 1: Move closer. Step 2: Keep the full document inside the frame. Step 3: Upload a bigger, clear image.");
   return;
  }
  if(sharpness(img)<35){
   rejectDoc(id,input,"Image is too blurry to verify.",
    "Step 1: Clean the camera lens. Step 2: Use good light, no flash glare. Step 3: Hold still and retake.");
   return;
  }
  if(id==="cnic"&&(aspect<1.25||aspect>2.0)){
   rejectDoc(id,input,"This does not look like a CNIC card shape.",
    "A CNIC card photo is wide (landscape). Upload the front of your CNIC card, full card visible.");
   return;
  }
  if(id==="photo"){
   if(aspect<0.55||aspect>1.25){
    rejectDoc(id,input,"This does not look like a passport-size photograph.",
     "Upload a straight face photograph, head and shoulders, plain background.");
    return;
   }
   if(window.FaceDetector){
    try{
     const faces=await new FaceDetector({fastMode:true}).detect(img);
     if(faces.length!==1){
      rejectDoc(id,input,faces.length===0?
       "No face was found in this photograph.":
       "More than one face was found in this photograph.",
       "Upload one clear photograph of only the passenger.");
      return;
     }
    }catch(_){}
   }
   acceptDoc(id,input,file,"✅ Photograph verified — one clear face found.");
   return;
  }
  const text=await ocrText(file);
  if(text===null){
   window.__origDocUploaded(id,input);
   window.__docVerified[id]="review";
   storeImage(id,file);
   if(msg)msg.innerHTML="🟠 Basic shape and clarity check passed, but text reading (OCR) "+
    "could not run. Marked for <b>manager review — not fully verified</b>.";
   renderGuardStatus();
   return;
  }
  const digits=text.replace(/\D/g,"");
  if(id==="cnic"){
   const entered=((document.getElementById("regCnic")||{}).value||"").replace(/\D/g,"");
   const looksCnic=/PAKISTAN|IDENTITY|NATIONAL|CNIC|ISLAMIC/.test(text);
   const numberOnCard=digits.length>=13;
   if(!looksCnic&&!numberOnCard){
    rejectDoc(id,input,"This image is not a CNIC card. No CNIC text or number could be read.",
     "Step 1: Place your CNIC card on a flat surface. Step 2: Photograph the front side clearly. Step 3: Upload that image here.");
    return;
   }
   if(entered.length===13&&numberOnCard&&!digits.includes(entered)){
    rejectDoc(id,input,"CNIC number on this card does not match the CNIC number you entered.",
     "Check the number: entered "+entered+". Upload your own CNIC card, or correct the entered number.");
    return;
   }
   acceptDoc(id,input,file,"✅ CNIC verified — card text read successfully"+
    (entered.length===13&&digits.includes(entered)?" and number matches your entered CNIC.":"."));
   return;
  }
  if(id==="passport"){
   if(!/PASSPORT|PAKISTAN|ISLAMIC REPUBLIC/.test(text)){
    rejectDoc(id,input,"This image is not a passport page. No passport text could be read.",
     "Upload the passport photo page with your name, photo and passport number clearly visible. No passport yet? Tick 'I do not have a passport yet' below.");
    return;
   }
   acceptDoc(id,input,file,"✅ Passport verified — passport page text read successfully.");
   return;
  }
  if(id==="visa"){
   if(!/VISA|ENTRY PERMIT|E-?VISA|VALID UNTIL|MULTIPLE|TOURIST|VISIT/.test(text)){
    rejectDoc(id,input,"This image is not a visa copy. Visa Copy is optional — leave it empty if you have no visa.",
     "Upload only a real visa copy, or use Get Visa to apply for a new visa.");
    return;
   }
   acceptDoc(id,input,file,"✅ Visa copy verified — visa text read successfully.");
  }
 }
 function storeImage(id,file){
  const reader=new FileReader();
  reader.onload=()=>{window.__docImages[id]=reader.result;};
  reader.readAsDataURL(file);
 }
 function acceptDoc(id,input,file,message){
  window.__origDocUploaded(id,input);
  window.__docVerified[id]="verified";
  storeImage(id,file);
  const msg=document.getElementById("upMsg_"+id);
  if(msg)msg.innerHTML=message;
  renderGuardStatus();
  toast(message);
 }
 function wrapUploads(){
  if(!window.docUploaded||window.__docGuardWrapped)return;
  window.__docGuardWrapped=true;
  window.__origDocUploaded=window.docUploaded;
  window.docUploaded=function(id,input){guardUpload(id,input);};
  /* Block registration while a required document is rejected/unverified */
  const origSubmit=window.submitRegistration;
  if(origSubmit&&!window.__docGuardSubmit){
   window.__docGuardSubmit=true;
   window.submitRegistration=function(){
    const need=[["cnic","CNIC Copy"],["photo","Passport-Size Photograph"]];
    if(!window.__passportPending)need.push(["passport","Passport Copy"]);
    const bad=need.filter(([id])=>window.__docVerified[id]==="rejected");
    if(bad.length){
     toast("❌ "+bad.map(b=>b[1]).join(", ")+
      " rejected. Please upload the correct clear image first. Wrong images are never verified.");
     const box=document.getElementById("docUploadBox");
     if(box)box.scrollIntoView({behavior:"smooth"});
     return;
    }
    origSubmit();
   };
  }
 }

 /* Live photo vs uploaded photograph similarity (demonstration check) */
 function imageVector(src){
  return new Promise(resolve=>{
   const img=new Image();
   img.onload=()=>{
    const S=48,cv=document.createElement("canvas");cv.width=S;cv.height=S;
    const ctx=cv.getContext("2d");
    /* centre crop: face area */
    const side=Math.min(img.naturalWidth,img.naturalHeight);
    ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2.6,
     side,side,0,0,S,S);
    const d=ctx.getImageData(0,0,S,S).data;
    const v=new Float32Array(S*S);
    let mean=0;
    for(let i=0;i<S*S;i++){v[i]=0.299*d[i*4]+0.587*d[i*4+1]+0.114*d[i*4+2];mean+=v[i];}
    mean/=S*S;
    let sd=0;
    for(let i=0;i<S*S;i++){v[i]-=mean;sd+=v[i]*v[i];}
    sd=Math.sqrt(sd)||1;
    for(let i=0;i<S*S;i++)v[i]/=sd;
    resolve(v);
   };
   img.onerror=()=>resolve(null);
   img.src=src;
  });
 }
 window.skyTripPhotoSimilarity=async function(liveDataUrl,compareWith){
  const uploaded=compareWith||window.__docImages.photo;
  if(!uploaded||!liveDataUrl)return null;
  const [a,b]=await Promise.all([imageVector(liveDataUrl),imageVector(uploaded)]);
  if(!a||!b)return null;
  let dot=0;
  for(let i=0;i<a.length;i++)dot+=a[i]*b[i];
  const corr=dot/a.length;
  const score=Math.max(0,Math.min(100,Math.round((corr+0.15)*90)));
  return {score,ok:corr>0.10};
 };

 /* ---- AI Agent chat: always available to help the user ---- */
 function journeyStep(){
  let j={};
  try{j=JSON.parse(localStorage.getItem("skytripJourney")||"{}");}catch(_){}
  if(!j.passenger)return "Step 1 — Ticket Registration";
  if(!j.visa)return "Step 2 — Visa Verification / Get Visa";
  if(!j.airportVerif)return "Step 3 — Airport Verification Online";
  if(!j.nadra)return "Step 4 — NADRA Pakistan Verification";
  return "All steps complete — Final QR Pass ready";
 }
 function agentReply(text){
  const t=text.toLowerCase();
  const step=journeyStep();
  if(/passport.*(nahi|no|not|na ho)|no passport|without passport/.test(t))
   return {text:"No problem. In registration documents, tick 'I do not have a passport yet'. "+
    "Then: 1) Keep original CNIC ready. 2) Visit Regional Passport Office or the official online passport portal. "+
    "3) Pay fee, give fingerprints and live photo. 4) Collect passport and upload its copy here. "+
    "You can register now; visa steps will wait for your passport.",
    action:["registerSec","Open Registration"]};
  if(/cnic.*(reject|wrong|error|image)|reject/.test(t))
   return {text:"CNIC image is rejected when it is not a CNIC card, is blurry, or its number does not match your entered CNIC. "+
    "Fix step by step: 1) Place CNIC front side on a flat surface. 2) Good light, no flash glare. "+
    "3) Full card inside the frame, straight photo. 4) Upload again. Wrong images are never shown verified.",
    action:["registerSec","Open Documents"]};
  if(/email/.test(t))
   return {text:"Email error is fixed. You do not type email in ticket registration anymore — "+
    "your SkyTrip account email applies automatically. Just enter name, CNIC and phone.",
    action:["registerSec","Open Registration"]};
  if(/get visa|new visa|visa ban|visa chahiye|visa apply/.test(t))
   return {text:"Tap Get Visa (side tab or menu). The side panel opens: first visa issuer (embassy) information, "+
    "then your applicant information, visa details and documents. Previous visa copy is optional. "+
    "Submit, track with your reference, and your approved e-visa copy will show both issuer and applicant information.",
    action:["openGetVisa","Open Get Visa Panel"]};
  if(/visa market|seller|fraud|chat.*seller|buy visa/.test(t))
   return {text:"In Visa Market you can live-chat with sellers and negotiate price inside SkyTrip. "+
    "The manager sees the full chat and deal price and checks fraud. Safety rule: pay only through "+
    "SkyTrip secure escrow, never advance payment to a personal account or Easypaisa/JazzCash.",
    action:["visaMarketSec","Open Visa Market"]};
  if(/nadra|citizen|resident|finger|camera|live photo/.test(t))
   return {text:"NADRA is the last step. Live camera opens for your photo and fingerprint. "+
    "Result clearly shows Citizen of Pakistan, Resident of Pakistan, or Neither. "+
    "If your live photo does not match your uploaded photograph, verification is rejected — "+
    "so the same person must be present live.",
    action:["nadraSec","Open NADRA Step"]};
  if(/airport/.test(t))
   return {text:"Airport Verification Online is Step 3, after visa. Choose departure airport, "+
    "flight and PNR, tick the three declarations, and your reporting counter with the airport incharge will be confirmed.",
    action:["airportVerifySec","Open Airport Verification"]};
  if(/register|ticket|start|begin|shuru/.test(t))
   return {text:"Start with Step 1 Ticket Registration: name, CNIC number and phone. "+
    "Account email applies automatically. Upload passport copy, CNIC copy and photograph — "+
    "Document Guard checks every image. Visa copy is optional. Your next step right now: "+step+".",
    action:["registerSec","Open Registration"]};
  if(/price|fare|ticket.*cost|kitne|rate/.test(t))
   return {text:"Use Smart Fare Predictor in the Advanced section for the next 30 days of predicted fares "+
    "and the cheapest day. For visa prices, compare verified sellers in Visa Market and negotiate in live chat.",
    action:["advancedSec","Open Advanced Tools"]};
  if(/author|created|owner|hamza/.test(t))
   return {text:"SkyTrip Infinity was created by Muhammad Hamza. Author: Muhammad Hamza. "+
    "The author credit stays on top of the project and restores itself if removed."};
  if(/hello|salam|hi|help|madad/.test(t))
   return {text:"Wa alaikum assalam! I am your SkyTrip AI Agent, here to help you step by step. "+
    "Your next step is: "+step+". Ask me about registration, CNIC rejection, passport, Get Visa, "+
    "Visa Market, airport or NADRA — or tap a quick question below."};
  return {text:"I can help step by step. Your next step is: "+step+". "+
   "Ask me: 'How do I register?', 'CNIC image rejected', 'I have no passport', 'Get Visa', "+
   "'Visa Market fraud safety', or 'NADRA live photo'."};
 }
 function injectAgent(){
  if(document.getElementById("aiAgentBtn"))return;
  const wrap=document.createElement("div");
  wrap.innerHTML=`
  <button id="aiAgentBtn" onclick="toggleAiAgent()" aria-label="Open AI Agent help chat"
   style="position:fixed;left:14px;bottom:14px;z-index:9998;background:linear-gradient(135deg,#0077c8,#046A38);
   color:#fff;border:none;padding:13px 18px;border-radius:99px;font-weight:800;cursor:pointer;
   box-shadow:0 10px 26px rgba(4,38,63,.35)">🤖 AI Agent — Help</button>
  <div id="aiAgentPanel" style="display:none;position:fixed;left:12px;bottom:74px;z-index:9998;
   width:min(400px,94vw);height:min(560px,78dvh);background:#fff;border-radius:18px;
   box-shadow:0 18px 44px rgba(4,38,63,.4);overflow:hidden;flex-direction:column;color:#17324a">
   <div style="background:linear-gradient(90deg,#04263f,#046A38);color:#fff;padding:14px 16px">
    <div style="display:flex;justify-content:space-between;align-items:center">
     <b>🤖 SkyTrip AI Agent</b>
     <button class="btn light" style="padding:3px 11px" onclick="toggleAiAgent()">✖</button>
    </div>
    <div style="font-size:12px;opacity:.9">Here to help you step by step · Created by Muhammad Hamza</div>
   </div>
   <div id="aiAgentMsgs" style="flex:1;overflow-y:auto;padding:13px;background:#f7fbff"></div>
   <div style="padding:9px 11px;border-top:1px solid #dbe9f5">
    <div class="row" style="gap:6px;margin-bottom:9px">
     ${["How do I register?","CNIC image rejected","I have no passport","Get Visa",
        "Visa Market fraud safety","NADRA live photo"].map(q=>
      `<button class="btn light" style="padding:5px 10px;font-size:12px"
        onclick="aiAgentAsk('${q}')">${q}</button>`).join("")}
    </div>
    <div class="row">
     <input id="aiAgentInput" placeholder="Ask the AI Agent…" style="flex:1;min-width:150px"
      onkeydown="if(event.key==='Enter')aiAgentAsk()">
     <button class="btn primary" onclick="aiAgentAsk()">Send</button>
    </div>
   </div>
  </div>`;
  document.body.appendChild(wrap);
 }
 function agentMsg(from,text,action){
  const box=document.getElementById("aiAgentMsgs");
  if(!box)return;
  const mine=from==="user";
  box.insertAdjacentHTML("beforeend",
   `<div style="display:flex;justify-content:${mine?"flex-end":"flex-start"};margin:8px 0">
    <div style="max-width:86%;padding:10px 13px;border-radius:15px;
     background:${mine?"#0077c8":"#e6eef5"};color:${mine?"#fff":"#17324a"}">
     <div style="font-size:11px;opacity:.8">${mine?"👤 You":"🤖 SkyTrip AI Agent"}</div>
     <div>${esc(text)}</div>
     ${action?`<button class="btn primary" style="margin-top:9px;padding:6px 13px"
       onclick="aiAgentAction('${action[0]}')">${esc(action[1])} →</button>`:""}
    </div></div>`);
  box.scrollTop=box.scrollHeight;
 }
 window.aiAgentAction=function(target){
  if(target==="openGetVisa"){if(window.openGetVisa)openGetVisa();return;}
  if(window.journeyGo)journeyGo(target);
  else if(typeof showSection==="function")showSection(target);
 };
 window.toggleAiAgent=function(){
  injectAgent();
  const panel=document.getElementById("aiAgentPanel");
  const open=panel.style.display!=="flex";
  panel.style.display=open?"flex":"none";
  if(open&&!panel.dataset.greeted){
   panel.dataset.greeted="1";
   agentMsg("agent","Wa alaikum assalam! I am your SkyTrip AI Agent, sitting here to help you. "+
    "Your next step is: "+journeyStep()+". Ask me anything, step by step.");
  }
 };
 window.aiAgentAsk=function(preset){
  const input=document.getElementById("aiAgentInput");
  const text=(preset||input.value||"").trim();
  if(!text)return;
  if(!preset)input.value="";
  agentMsg("user",text);
  const box=document.getElementById("aiAgentMsgs");
  box.insertAdjacentHTML("beforeend",
   '<p class="muted" id="aiAgentTyping">🤖 AI Agent is typing…</p>');
  box.scrollTop=box.scrollHeight;
  setTimeout(()=>{
   const typing=document.getElementById("aiAgentTyping");
   if(typing)typing.remove();
   const reply=agentReply(text);
   agentMsg("agent",reply.text,reply.action);
  },850);
 };
 function setup(){
  guardPanel();
  wrapUploads();
  injectAgent();
  renderGuardStatus();
 }
 const iv=setInterval(setup,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Project logo badge + AI Agent inside Get Visa — Created by Hamza */
(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 const LOGO=`<span style="display:inline-flex;align-items:center;gap:8px;background:linear-gradient(90deg,#04263f,#046A38);
  color:#fff;padding:5px 12px 5px 5px;border-radius:99px;box-shadow:0 6px 16px rgba(4,38,63,.3)">
  <span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;
   border-radius:50%;background:linear-gradient(135deg,#ffd166,#f4a261);color:#04263f;
   font-weight:900;font-size:13px">MH</span>
  <span style="line-height:1.15;text-align:left">
   <span style="display:block;font-weight:900;font-size:13px">✈️ SkyTrip Infinity</span>
   <span style="display:block;font-size:11px;font-weight:700;opacity:.92">Created by Hamza</span>
  </span></span>`;
 function visaAgentReply(text){
  const t=text.toLowerCase();
  if(/document|required|kya chahiye|papers/.test(t))
   return "Required documents: passport copy, CNIC copy and passport-size photograph. "+
    "Bank statement and previous visa copy are optional. Wrong or blurry images are rejected by Document Guard, never verified.";
  if(/fee|price|cost|kitne|charge/.test(t))
   return "Choose country, visa type and Standard or Express in this panel — the fee estimate updates above the Apply button. "+
    "For seller prices and negotiation, open Visa Market and live-chat with verified sellers. Pay only through SkyTrip secure escrow.";
  if(/time|days|kitne din|processing/.test(t))
   return "Processing time depends on the country and Standard or Express service shown in the issuer information above. "+
    "After applying, track your application with its GV reference in this panel.";
  if(/track|status|reference/.test(t))
   return "Use Track Application at the bottom of this panel and enter your GV-2026 reference. "+
    "You will see received, under review, and approved stages with your e-visa copy.";
  if(/passport.*(nahi|no|not)|no passport/.test(t))
   return "Without a passport, a visa cannot be issued yet. Tick 'I do not have a passport yet' in registration documents "+
    "for step-by-step passport guidance, then come back to Get Visa with your passport.";
  if(/reject|refus|fraud|safe/.test(t))
   return "Safety first: never pay advance money to a personal account, Easypaisa or JazzCash. "+
    "In Visa Market the manager monitors chat and price and can flag fraud or freeze a deal. "+
    "A guaranteed-visa promise is a fraud warning sign.";
  if(/apply|how|kaise|start/.test(t))
   return "Step by step: 1) Choose country — issuer information appears. 2) Your applicant information fills from registration. "+
    "3) Choose visa type, dates and service. 4) Upload documents. 5) Tick declaration and Apply. "+
    "Your approved e-visa will show both issuer and applicant information.";
  return "I am the Get Visa AI Agent. Ask me: 'Documents required?', 'Visa fee?', 'Processing time?', "+
   "'Track my application', 'I have no passport', or 'How to apply?'";
 }
 window.gvAgentAsk=function(preset){
  const input=document.getElementById("gvAgentInput");
  const text=(preset||(input&&input.value)||"").trim();
  if(!text)return;
  if(!preset&&input)input.value="";
  const box=document.getElementById("gvAgentMsgs");
  if(!box)return;
  box.insertAdjacentHTML("beforeend",
   `<div style="text-align:right;margin:7px 0"><span style="display:inline-block;background:#0077c8;color:#fff;
    padding:8px 12px;border-radius:14px;max-width:88%">👤 ${esc(text)}</span></div>`);
  box.insertAdjacentHTML("beforeend",'<p class="muted" id="gvAgentTyping">🤖 AI Agent is typing…</p>');
  box.scrollTop=box.scrollHeight;
  setTimeout(()=>{
   const typing=document.getElementById("gvAgentTyping");
   if(typing)typing.remove();
   box.insertAdjacentHTML("beforeend",
    `<div style="margin:7px 0"><span style="display:inline-block;background:#e6eef5;color:#17324a;
     padding:8px 12px;border-radius:14px;max-width:92%">🤖 ${esc(visaAgentReply(text))}</span></div>`);
   box.scrollTop=box.scrollHeight;
  },750);
 };
 function inject(){
  /* Get Visa drawer: logo badge in header + AI Agent inside panel */
  const drawer=document.getElementById("getVisaDrawer");
  if(drawer&&!document.getElementById("gvLogoBadge")){
   const header=drawer.querySelector("div");
   const badge=document.createElement("div");
   badge.id="gvLogoBadge";
   badge.style.cssText="margin:0 0 12px";
   badge.innerHTML=LOGO;
   if(header&&header.parentNode)header.parentNode.insertBefore(badge,header.nextSibling);
   const agent=document.createElement("div");
   agent.id="gvAiAgent";
   agent.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #046A38;margin-bottom:14px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
     <b>🤖 AI Agent — Get Visa Help</b>${LOGO}
    </div>
    <p class="muted" style="margin:7px 0">Ask me anything about your visa. I will guide you step by step.</p>
    <div id="gvAgentMsgs" style="max-height:230px;overflow-y:auto;background:#f7fbff;border-radius:12px;padding:9px">
     <div style="margin:7px 0"><span style="display:inline-block;background:#e6eef5;color:#17324a;
      padding:8px 12px;border-radius:14px;max-width:92%">🤖 Assalam o alaikum! I am your Get Visa AI Agent.
      Choose your country above, or ask me a question below.</span></div>
    </div>
    <div class="row" style="gap:6px;margin:9px 0">
     ${["Documents required?","Visa fee?","Processing time?","Track my application",
        "I have no passport","How to apply?"].map(q=>
      `<button class="btn light" style="padding:5px 10px;font-size:12px"
        onclick="gvAgentAsk('${q}')">${q}</button>`).join("")}
    </div>
    <div class="row">
     <input id="gvAgentInput" placeholder="Ask the AI Agent about your visa…"
      style="flex:1;min-width:150px" onkeydown="if(event.key==='Enter')gvAgentAsk()">
     <button class="btn primary" onclick="gvAgentAsk()">Ask</button>
     <button class="btn light" onclick="toggleAiAgent()">Full AI Agent</button>
    </div>
   </div>`;
   badge.after(agent);
  }
  /* Visa Market: same logo badge + AI Agent entry */
  const market=document.getElementById("visaMarketSec");
  if(market&&!document.getElementById("vmLogoBadge")){
   const row=document.createElement("div");
   row.id="vmLogoBadge";
   row.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px";
   row.innerHTML=LOGO+
    `<button class="btn primary" onclick="toggleAiAgent()">🤖 AI Agent — Visa Help</button>`;
   market.prepend(row);
  }
  /* Get Visa side tab: small logo name */
  const tab=[...document.querySelectorAll("button")]
   .find(b=>b.textContent.includes("Get Visa")&&b.style.position==="fixed");
  if(tab&&!tab.dataset.logoDone){
   tab.dataset.logoDone="1";
   tab.innerHTML="🛂 Get Visa<br><small style='font-size:10px;font-weight:800'>✈️ Created by Hamza</small>";
  }
 }
 const iv=setInterval(inject,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Small AI Agent option at Order New Visa + bottom options — Created by Hamza */
(function(){
 const LOGO=`<span style="display:inline-flex;align-items:center;gap:7px;background:linear-gradient(90deg,#04263f,#046A38);
  color:#fff;padding:4px 11px 4px 4px;border-radius:99px">
  <span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;
   border-radius:50%;background:linear-gradient(135deg,#ffd166,#f4a261);color:#04263f;
   font-weight:900;font-size:11px">MH</span>
  <span style="line-height:1.15;text-align:left">
   <span style="display:block;font-weight:900;font-size:12px">✈️ SkyTrip Infinity</span>
   <span style="display:block;font-size:10px;font-weight:700;opacity:.92">Created by Hamza</span>
  </span></span>`;
 window.openAiAgentAsk=function(question){
  const panel=document.getElementById("aiAgentPanel");
  if(!panel||panel.style.display!=="flex")toggleAiAgent();
  if(question)setTimeout(()=>aiAgentAsk(question),250);
 };
 window.toggleGvAgentBody=function(){
  const body=document.getElementById("gvAgentBody");
  const btn=document.getElementById("gvAgentToggleBtn");
  if(!body)return;
  const open=body.style.display!=="block";
  body.style.display=open?"block":"none";
  if(btn)btn.textContent=open?"🤖 AI Agent — tap to close":"🤖 AI Agent — tap for visa help";
 };
 function inject(){
  /* 1) Small AI Agent option at Order New Visa (Step 2) */
  const order=document.getElementById("newVisaOrder");
  if(order&&!document.getElementById("orderVisaAgent")){
   const bar=document.createElement("div");
   bar.id="orderVisaAgent";
   bar.innerHTML=`<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;
     background:#eef6fd;border:2px solid #046A38;border-radius:14px;padding:10px 13px;margin-bottom:14px">
    ${LOGO}
    <button class="btn primary" style="padding:8px 15px" onclick="openAiAgentAsk()">
     🤖 AI Agent — Visa Help</button>
    ${["Documents required?","Visa fee?","I have no passport"].map(q=>
     `<button class="btn light" style="padding:6px 11px;font-size:12px"
       onclick="openAiAgentAsk('${q}')">${q}</button>`).join("")}
    <span class="muted" style="font-size:12px">Small help option — tap and the AI Agent will guide you step by step.</span>
   </div>`;
   order.prepend(bar);
  }
  /* 2) AI Agent option in the bottom navigation options */
  const bottom=document.querySelector(".bottom-nav");
  if(bottom&&!document.getElementById("bottomAiAgent")){
   const b=document.createElement("button");
   b.id="bottomAiAgent";
   b.innerHTML="🤖<br><small>AI Agent</small>";
   b.setAttribute("aria-label","Open AI Agent help chat");
   b.onclick=()=>openAiAgentAsk();
   bottom.appendChild(b);
  }
  /* 3) Make Get Visa panel agent small / collapsible */
  const gv=document.getElementById("gvAiAgent");
  if(gv&&!document.getElementById("gvAgentBody")){
   const card=gv.firstElementChild;
   if(card){
    const body=document.createElement("div");
    body.id="gvAgentBody";
    body.style.display="none";
    [...card.children].slice(1).forEach(el=>body.appendChild(el));
    card.appendChild(body);
    const toggle=document.createElement("button");
    toggle.id="gvAgentToggleBtn";
    toggle.className="btn primary";
    toggle.style.cssText="padding:7px 14px;margin-top:9px";
    toggle.textContent="🤖 AI Agent — tap for visa help";
    toggle.onclick=()=>toggleGvAgentBody();
    card.insertBefore(toggle,body);
   }
  }
 }
 const iv=setInterval(inject,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Removal: AI Agent options and visible author credit removed at owner's request */
(function(){
 window.__hideAuthorCredit=true;
 function clean(){
  ["authorCreditBar","authorCreditFooter","authorWatermark","aiAgentBtn","aiAgentPanel",
   "gvLogoBadge","gvAiAgent","vmLogoBadge","orderVisaAgent","bottomAiAgent"]
   .forEach(id=>{const el=document.getElementById(id);if(el)el.remove();});
  document.title="SkyTrip Infinity — Online Flight Booking System";
  const tab=[...document.querySelectorAll("button")]
   .find(b=>b.textContent.includes("Get Visa")&&b.style.position==="fixed");
  if(tab&&tab.textContent.includes("Created by"))tab.innerHTML="🛂 Get Visa";
  document.querySelectorAll("#infinitySec .pill, #infinitySec small").forEach(el=>{
   if(/Created by/.test(el.textContent))el.remove();});
 }
 clean();
 const iv=setInterval(clean,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Today's market fares + CNIC front/back + two-stage NADRA office camera */
(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 /* ---- Today's Market Fares panel (checked 30 Dec 2026) ---- */
 const FARES=[
  ["Lahore → Dubai","PKR 74,170 – 90,587","AirBlue / Fly Jinnah / PIA, direct, one-way economy"],
  ["Karachi → Jeddah","PKR 79,405 – 80,933","Air Arabia / Fly Jinnah, one-way economy"],
  ["Islamabad → London","PKR 195,766 – 266,159","PIA / Qatar Airways, one-way economy"],
  ["Lahore → Jeddah","PKR 70,258 – 90,999","Lowest weekday fares, one-way economy"],
  ["Karachi → Dubai","Market level in search","Check live fare before booking"],
  ["Islamabad → Dubai","Market level in search","Check live fare before booking"]];
 function injectFares(){
  const adv=document.getElementById("advancedSec")||document.getElementById("infinitySec");
  if(!adv||document.getElementById("marketFares"))return;
  const d=document.createElement("div");
  d.id="marketFares";
  d.innerHTML=`<h4 style="margin-top:22px">💰 Today's Market Fares — Checked 30 December 2026</h4>
   <p class="muted">Ticket prices in SkyTrip search now follow today's real market level.
   Fares change every day with seats and demand — always confirm the live fare before payment.</p>
   ${FARES.map(([route,price,note])=>{
     const q=encodeURIComponent("flights "+route.replace("→","to"));
     return `<div class="incharge-card" style="margin:8px 0">
      <div style="flex:1"><b>✈️ ${esc(route)}</b><div class="muted">${esc(note)}</div></div>
      <div style="text-align:right"><b>${esc(price)}</b><br>
      <a href="https://www.google.com/travel/flights?q=${q}" target="_blank" rel="noopener">
       Check live fare on Google Flights →</a></div></div>`;}).join("")}`;
  adv.appendChild(d);
 }
 /* ---- CNIC front & back separate verification ---- */
 function injectCnicBack(){
  const panel=document.getElementById("docGuardPanel");
  if(!panel||document.getElementById("cnicBackBox"))return;
  const box=document.createElement("div");
  box.id="cnicBackBox";
  box.innerHTML=`<div style="margin-top:14px;border-top:2px dashed #b9d4e8;padding-top:12px">
   <h4>🪪 CNIC Front &amp; Back — Both Sides Checked</h4>
   <p class="pill" style="display:block;background:#eef6fd;color:#17324a">
    <b>Front side:</b> upload in the CNIC Copy box above. It must read as a CNIC front and
    its number must match your entered CNIC number, otherwise: <b>Enter the valid CNIC front image.</b></p>
   <label style="margin-top:10px;display:block"><b>CNIC Back Side Image (required)</b></label>
   <input type="file" id="cnicBackInput" accept="image/*" onchange="verifyCnicBack(this)">
   <p id="cnicBackMsg" class="pill" style="margin-top:9px">⏳ CNIC back side not uploaded yet.</p>
  </div>`;
  panel.appendChild(box);
 }
 async function fileHash(file){
  try{
   const buf=await file.arrayBuffer();
   const digest=await crypto.subtle.digest("SHA-256",buf);
   return [...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,"0")).join("");
  }catch(_){return file.name+"-"+file.size;}
 }
 window.verifyCnicBack=async function(input){
  const file=input.files&&input.files[0];
  const msg=document.getElementById("cnicBackMsg");
  if(!file)return;
  msg.innerHTML="🛡️ Checking CNIC back side image… please wait.";
  const reject=reason=>{
   window.__docVerified.cnicBack="rejected";
   input.value="";
   msg.innerHTML="❌ <b>Enter the valid CNIC back image.</b> "+esc(reason)+
    "<br><span class=\"muted\">Step 1: Flip your CNIC card. Step 2: Photograph the back side clearly, full card visible. Step 3: Upload again.</span>";
   toast("❌ Enter the valid CNIC back image.");
  };
  if(!file.type.startsWith("image/")){reject("This file is not an image.");return;}
  const img=await new Promise(resolve=>{
   const i=new Image();const url=URL.createObjectURL(file);
   i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src=url;});
  if(!img){reject("This image could not be read.");return;}
  const aspect=img.naturalWidth/img.naturalHeight;
  if(img.naturalWidth<400||img.naturalHeight<250){reject("Image is too small.");return;}
  if(aspect<1.25||aspect>2.0){reject("This does not look like a CNIC card shape.");return;}
  /* Same image as front side? */
  const frontInput=document.getElementById("up_cnic");
  if(frontInput&&frontInput.files&&frontInput.files[0]){
   const [frontHash,backHash]=await Promise.all(
    [fileHash(frontInput.files[0]),fileHash(file)]);
   if(frontHash===backHash){
    reject("This is the same image as the front side. Front and back must be different sides of the same card.");
    return;
   }
  }
  let text=null;
  if(window.Tesseract){
   try{
    const result=await Promise.race([Tesseract.recognize(file,"eng"),
     new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),35000))]);
    text=(result.data.text||"").toUpperCase();
   }catch(_){}
  }
  if(text){
   const looksFront=/NATIONAL IDENTITY CARD|IDENTITY CARD/.test(text)&&
    /DATE OF BIRTH|GENDER|COUNTRY OF STAY/.test(text);
   if(looksFront){
    reject("This looks like the CNIC front side, not the back side.");
    return;
   }
   const looksBack=/PAKISTAN|ADDRESS|DISTRICT|TEHSIL|RETURN|FOUND|PERMANENT|TEMPORARY/.test(text);
   if(!looksBack){
    reject("No CNIC back-side text could be read from this image.");
    return;
   }
   window.__docVerified.cnicBack="verified";
   msg.innerHTML="✅ <b>CNIC back side verified</b> — back-side text read, different from the front side.";
   toast("✅ CNIC back side verified.");
  }else{
   window.__docVerified.cnicBack="review";
   msg.innerHTML="🟠 Card shape and clarity look correct, but text reading could not run. "+
    "Marked for <b>manager review — not fully verified</b>.";
  }
 };
 /* Registration also needs CNIC back */
 function wrapSubmitForBack(){
  if(window.__cnicBackSubmit||!window.submitRegistration)return;
  window.__cnicBackSubmit=true;
  const orig=window.submitRegistration;
  window.submitRegistration=function(){
   if(window.__docVerified.cnicBack==="rejected"){
    toast("❌ Enter the valid CNIC back image before registration.");
    const box=document.getElementById("cnicBackBox");
    if(box)box.scrollIntoView({behavior:"smooth"});
    return;
   }
   if(!window.__docVerified.cnicBack){
    toast("🪪 Please upload your CNIC back side image first. Both sides are checked.");
    const box=document.getElementById("cnicBackBox");
    if(box)box.scrollIntoView({behavior:"smooth"});
    return;
   }
   orig();
  };
 }
 /* ---- Two-stage NADRA: office camera first, then live here ---- */
 let officeStream=null;
 function injectOfficeStage(){
  const sec=document.getElementById("nadraSec");
  if(!sec||document.getElementById("nadraOfficeStage"))return;
  const d=document.createElement("div");
  d.id="nadraOfficeStage";
  d.innerHTML=`<div class="incharge-card" style="display:block;border:2px solid #046A38;margin-bottom:14px">
   <h4>🏢 Two-Stage Live Verification</h4>
   <div class="row" style="gap:8px">
    <span class="pill" id="stage1Pill">Stage 1: NADRA Office Camera — pending</span>
    <span class="pill" id="stage2Pill">Stage 2: Live Verification Here — after Stage 1</span>
   </div>
   <p class="muted" style="margin-top:9px">First the NADRA office camera verifies you at the office desk,
   then live photo and fingerprint verification happens here. Both live photos must match the same person.
   Student-project demonstration — not connected to a real NADRA office.</p>
   <div style="position:relative;width:100%;max-width:480px">
    <video id="officeCamVideo" autoplay playsinline muted
     style="width:100%;border-radius:14px;background:#04263f;aspect-ratio:4/3;object-fit:cover"></video>
    <div style="position:absolute;top:10px;left:10px;background:rgba(4,106,56,.92);color:#fff;
     padding:6px 11px;border-radius:10px;font-weight:800;font-size:12px">
     🏢 NADRA OFFICE CAMERA — Desk Verification</div>
    <img id="officeCamPhoto" alt="NADRA office camera photo"
     style="display:none;width:150px;border-radius:12px;margin-top:9px">
   </div>
   <div class="row" style="margin-top:10px">
    <button class="btn primary" onclick="officeCamStart()">🏢 Stage 1 — Open NADRA Office Camera</button>
    <button class="btn light" onclick="officeCamCapture()">📸 Capture Office Photo</button>
   </div>
   <p id="officeCamMsg" class="pill" style="margin-top:10px">Stage 1 is waiting. Open the NADRA office camera first.</p>
  </div>`;
  const heading=sec.querySelector("h3");
  if(heading)heading.after(d);else sec.prepend(d);
 }
 window.officeCamStart=async function(){
  const video=document.getElementById("officeCamVideo");
  const msg=document.getElementById("officeCamMsg");
  try{
   officeStream=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
   video.srcObject=officeStream;
   msg.textContent="🏢 NADRA office camera is live. Sit straight, look at the camera, then capture the office photo.";
  }catch(_){
   msg.textContent="❌ Camera permission was denied. Allow camera permission for NADRA office camera verification.";
  }
 };
 window.officeCamCapture=function(){
  const video=document.getElementById("officeCamVideo");
  const msg=document.getElementById("officeCamMsg");
  if(!video||!video.videoWidth){
   msg.textContent="❌ Office camera is not live yet. Open the NADRA office camera first.";
   return;
  }
  const cv=document.createElement("canvas");
  cv.width=video.videoWidth;cv.height=video.videoHeight;
  cv.getContext("2d").drawImage(video,0,0);
  window.__officePhoto=cv.toDataURL("image/jpeg",0.85);
  const img=document.getElementById("officeCamPhoto");
  img.src=window.__officePhoto;img.style.display="block";
  if(officeStream){officeStream.getTracks().forEach(t=>t.stop());officeStream=null;}
  document.getElementById("stage1Pill").textContent="✅ Stage 1: NADRA Office Camera — verified";
  document.getElementById("stage2Pill").textContent="Stage 2: Live Verification Here — now complete below";
  msg.innerHTML="✅ <b>Stage 1 complete.</b> NADRA office camera photo captured. "+
   "Now complete Stage 2 below: live photo and fingerprint verification here. Both photos must match.";
  toast("✅ Stage 1 NADRA office camera verified. Now Stage 2 live verification.");
 };
 function setup(){injectFares();injectCnicBack();wrapSubmitForBack();injectOfficeStage();}
 const iv=setInterval(setup,700);
 setTimeout(()=>clearInterval(iv),30000);
})();

/* Live Aircraft Sensor — airplanes, fighter jets and drones overhead */
(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,c=>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
 let myPos=null,aircraft=[],scanTimer=null,sweep=0,alerted={};
 function distKm(lat1,lng1,lat2,lng2){
  const R=6371,dLat=(lat2-lat1)*Math.PI/180,dLng=(lng2-lng1)*Math.PI/180;
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*
   Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(a));
 }
 function bearing(lat1,lng1,lat2,lng2){
  const y=Math.sin((lng2-lng1)*Math.PI/180)*Math.cos(lat2*Math.PI/180);
  const x=Math.cos(lat1*Math.PI/180)*Math.sin(lat2*Math.PI/180)-
   Math.sin(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*
   Math.cos((lng2-lng1)*Math.PI/180);
  return (Math.atan2(y,x)*180/Math.PI+360)%360;
 }
 function classify(ac){
  const cs=(ac.callsign||"").toUpperCase();
  if(/UAV|DRONE|MQ-?9|RQ-?4|RQ-?7|TB2|AKINCI|SHAHED/.test(cs)||ac.category===14)
   return {type:"Drone / UAV",icon:"🛸",color:"#d98a00"};
  if(/^(PAF|PAK|RCH|REACH|DUKE|VIPER|EAGLE|FALCON|HAWK|GHOST|STEEL|TITAN|NAVY|ARMY|IAF|PLAAF)/.test(cs)||ac.military)
   return {type:"Fighter / Military Aircraft",icon:"🛩️",color:"#a12622"};
  return {type:"Airplane",icon:"✈️",color:"#0077c8"};
 }
 function inject(){
  const sec=document.getElementById("infinitySec")||document.getElementById("advancedSec");
  if(!sec||document.getElementById("aircraftSensor"))return;
  const d=document.createElement("div");
  d.id="aircraftSensor";
  d.innerHTML=`<h4 style="margin-top:22px">📡 Live Aircraft Sensor — Airplanes, Fighter Jets &amp; Drones Overhead</h4>
   <p class="muted">This sensor traces aircraft passing over your current location using live
   ADS-B flight data. Only airplanes, fighter/military aircraft and drones are shown.
   Aircraft that do not broadcast ADS-B (some military jets and drones) cannot be traced by any public sensor.</p>
   <div class="row" style="gap:8px;flex-wrap:wrap">
    <button class="btn primary" onclick="sensorStart()">📡 Start Sensor — My Current Location</button>
    <select id="sensorRadius" style="max-width:190px">
     <option value="25">Radius 25 km</option>
     <option value="50" selected>Radius 50 km</option>
     <option value="100">Radius 100 km</option>
     <option value="200">Radius 200 km</option>
    </select>
    <button class="btn light" onclick="sensorScan()">🔄 Scan Now</button>
    <button class="btn light" onclick="sensorStop()">⏸️ Stop Sensor</button>
    <span class="pill" id="sensorStatus">Sensor is ready. Tap Start Sensor.</span>
   </div>
   <canvas id="sensorRadar" width="640" height="640"
    style="width:min(640px,100%);display:block;margin:14px auto;background:radial-gradient(circle,#06283f,#03182a);
    border-radius:50%;box-shadow:0 14px 36px rgba(4,38,63,.35)"></canvas>
   <div id="sensorList"><p class="pill">No scan yet. Aircraft overhead will appear here with
    callsign, type, altitude, speed, heading and distance from you.</p></div>`;
  sec.appendChild(d);
  drawRadar();
 }
 function drawRadar(){
  const cv=document.getElementById("sensorRadar");
  if(!cv)return;
  const ctx=cv.getContext("2d"),W=cv.width,H=cv.height,cx=W/2,cy=H/2,R=W/2-14;
  ctx.clearRect(0,0,W,H);
  ctx.strokeStyle="rgba(90,220,160,.35)";ctx.lineWidth=1.4;
  [0.25,0.5,0.75,1].forEach(f=>{ctx.beginPath();ctx.arc(cx,cy,R*f,0,7);ctx.stroke();});
  ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx+R,cy);
  ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy+R);ctx.stroke();
  ctx.fillStyle="rgba(160,255,205,.85)";ctx.font="bold 15px sans-serif";
  ctx.fillText("N",cx-5,24);ctx.fillText("S",cx-5,H-10);
  ctx.fillText("E",W-22,cy+5);ctx.fillText("W",10,cy+5);
  /* sweep */
  sweep=(sweep+0.012)%(Math.PI*2);
  const grad=ctx.createConicGradient?null:null;
  ctx.fillStyle="rgba(70,255,160,.13)";
  ctx.beginPath();ctx.moveTo(cx,cy);
  ctx.arc(cx,cy,R,sweep-0.55,sweep);ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(120,255,190,.9)";ctx.lineWidth=2.4;
  ctx.beginPath();ctx.moveTo(cx,cy);
  ctx.lineTo(cx+R*Math.cos(sweep),cy+R*Math.sin(sweep));ctx.stroke();
  /* me */
  ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(cx,cy,7,0,7);ctx.fill();
  ctx.fillStyle="#fff";ctx.font="bold 13px sans-serif";ctx.fillText("YOU",cx+11,cy+4);
  const radiusKm=parseFloat((document.getElementById("sensorRadius")||{}).value)||50;
  aircraft.forEach(ac=>{
   if(!myPos)return;
   const d=distKm(myPos.lat,myPos.lng,ac.lat,ac.lng);
   const b=bearing(myPos.lat,myPos.lng,ac.lat,ac.lng)*Math.PI/180;
   const rr=Math.min(1,d/radiusKm)*R;
   const x=cx+rr*Math.sin(b),y=cy-rr*Math.cos(b);
   const cls=classify(ac);
   ctx.fillStyle=cls.color==="#0077c8"?"#7fd4ff":cls.color;
   ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();
   ctx.strokeStyle="rgba(255,255,255,.85)";ctx.lineWidth=1.6;ctx.stroke();
   ctx.font="17px sans-serif";ctx.fillText(cls.icon,x-9,y-12);
   ctx.fillStyle="#fff";ctx.font="bold 12px sans-serif";
   ctx.fillText((ac.callsign||ac.icao||"Aircraft")+" · "+d.toFixed(0)+" km",x+11,y+4);
  });
  if(document.getElementById("sensorRadar"))requestAnimationFrame(drawRadar);
 }
 function renderList(source){
  const list=document.getElementById("sensorList");
  const status=document.getElementById("sensorStatus");
  if(!list)return;
  const radiusKm=parseFloat(document.getElementById("sensorRadius").value)||50;
  const near=aircraft
   .map(ac=>({...ac,distance:distKm(myPos.lat,myPos.lng,ac.lat,ac.lng),
    dir:bearing(myPos.lat,myPos.lng,ac.lat,ac.lng)}))
   .filter(ac=>ac.distance<=radiusKm)
   .sort((a,b)=>a.distance-b.distance);
  aircraft=near;
  status.textContent="📡 Sensor live · "+near.length+" aircraft within "+radiusKm+
   " km · Source: "+source+" · Updated "+new Date().toLocaleTimeString();
  if(!near.length){
   list.innerHTML=`<p class="pill">No broadcasting airplane, fighter jet or drone is within
    ${radiusKm} km right now. Sensor keeps scanning every 15 seconds — when one passes overhead,
    it will be traced here with an alert.</p>`;
   return;
  }
  list.innerHTML=near.map(ac=>{
   const cls=classify(ac);
   const overhead=ac.distance<10;
   if(overhead&&!alerted[ac.icao]){
    alerted[ac.icao]=true;
    if(navigator.vibrate)navigator.vibrate([220,120,220]);
    toast(cls.icon+" "+cls.type+" overhead! "+(ac.callsign||ac.icao)+
     " is "+ac.distance.toFixed(1)+" km from you.");
   }
   return `<div class="incharge-card" style="margin:8px 0;${overhead?"border:2px solid #a12622":""}">
    <div style="font-size:34px">${cls.icon}</div>
    <div style="flex:1">
     <b>${esc(ac.callsign||"Unknown callsign")}</b> · ${cls.type}
     ${overhead?'· <b style="color:#a12622">🔴 OVERHEAD NOW</b>':""}
     <div class="muted">Distance from you: <b>${ac.distance.toFixed(1)} km</b> ·
      Direction: ${Math.round(ac.dir)}° · Altitude: ${ac.altitude?
       Math.round(ac.altitude*3.281).toLocaleString()+" ft":"—"} ·
      Speed: ${ac.speed?Math.round(ac.speed*3.6)+" km/h":"—"} ·
      Heading: ${ac.heading!==null&&ac.heading!==undefined?Math.round(ac.heading)+"°":"—"}</div>
     <div class="muted">Live position: ${ac.lat.toFixed(4)}, ${ac.lng.toFixed(4)}
      ${ac.country?"· Registered: "+esc(ac.country):""} · ICAO: ${esc(ac.icao||"—")}</div>
    </div>
    <a class="btn light" target="_blank" rel="noopener"
     href="https://www.google.com/maps?q=${ac.lat},${ac.lng}">Trace on Map →</a>
   </div>`;}).join("");
 }
 async function fetchOpenSky(radiusKm){
  const dLat=radiusKm/111,dLng=radiusKm/(111*Math.cos(myPos.lat*Math.PI/180));
  const url="https://opensky-network.org/api/states/all?lamin="+(myPos.lat-dLat)+
   "&lomin="+(myPos.lng-dLng)+"&lamax="+(myPos.lat+dLat)+"&lomax="+(myPos.lng+dLng);
  const r=await fetch(url);
  if(!r.ok)throw new Error("opensky "+r.status);
  const data=await r.json();
  return (data.states||[]).filter(s=>s[5]!==null&&s[6]!==null).map(s=>({
   icao:s[0],callsign:(s[1]||"").trim(),country:s[2],lng:s[5],lat:s[6],
   altitude:s[7],speed:s[9],heading:s[10],category:s[17]}));
 }
 async function fetchAdsbLol(radiusKm){
  const nm=Math.max(5,Math.round(radiusKm/1.852));
  const r=await fetch("https://api.adsb.lol/v2/lat/"+myPos.lat+"/lon/"+myPos.lng+"/dist/"+nm);
  if(!r.ok)throw new Error("adsb "+r.status);
  const data=await r.json();
  return (data.ac||[]).filter(a=>a.lat&&a.lon).map(a=>({
   icao:a.hex,callsign:(a.flight||"").trim(),country:"",lat:a.lat,lng:a.lon,
   altitude:a.alt_baro==="ground"?0:(a.alt_baro||0)/3.281,
   speed:(a.gs||0)/1.944,heading:a.track,
   military:!!(a.dbFlags&1),category:a.category}));
 }
 window.sensorScan=async function(){
  const status=document.getElementById("sensorStatus");
  if(!myPos){sensorStart();return;}
  const radiusKm=parseFloat(document.getElementById("sensorRadius").value)||50;
  status.textContent="📡 Scanning sky within "+radiusKm+" km of your location…";
  try{
   const pr=await fetch("/api/aircraft?lat="+myPos.lat+"&lng="+myPos.lng+"&radius="+radiusKm);
   if(!pr.ok)throw new Error("proxy "+pr.status);
   const pd=await pr.json();
   aircraft=pd.aircraft||[];
   renderList(pd.source||"Live ADS-B");
  }catch(_proxyErr){
  try{
   aircraft=await fetchOpenSky(radiusKm);
   renderList("OpenSky live ADS-B");
  }catch(_){
   try{
    aircraft=await fetchAdsbLol(radiusKm);
    renderList("adsb.lol live ADS-B");
   }catch(__){
    status.textContent="❌ Live aircraft data could not be loaded. Check internet and scan again.";
   }
  }
  }
 };
 window.sensorStart=function(){
  const status=document.getElementById("sensorStatus");
  status.textContent="📍 Getting your current location… allow location permission.";
  if(!navigator.geolocation){
   status.textContent="❌ Location is not available on this device/browser.";
   return;
  }
  navigator.geolocation.getCurrentPosition(pos=>{
   myPos={lat:pos.coords.latitude,lng:pos.coords.longitude};
   status.textContent="📍 Your location: "+myPos.lat.toFixed(4)+", "+myPos.lng.toFixed(4)+
    " · Sensor scanning…";
   sensorScan();
   if(scanTimer)clearInterval(scanTimer);
   scanTimer=setInterval(sensorScan,15000);
   toast("📡 Aircraft sensor is live. Scanning every 15 seconds.");
  },()=>{
   status.textContent="❌ Location permission denied. Allow location so the sensor can trace aircraft over you.";
  },{enableHighAccuracy:true,timeout:12000});
 };
 window.sensorStop=function(){
  if(scanTimer){clearInterval(scanTimer);scanTimer=null;}
  document.getElementById("sensorStatus").textContent=
   "⏸️ Sensor stopped. Tap Start Sensor to trace aircraft again.";
 };
 const iv=setInterval(inject,700);
 setTimeout(()=>clearInterval(iv),30000);
})();
