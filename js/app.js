/* SkyTrip frontend. Talks to the Java backend REST API.
   If the API is unreachable (index.html opened directly), a built-in demo
   fallback keeps every screen working for presentation. */
const $ = id => document.getElementById(id);
let airports = [], flights = [], currentUser = null, selectedFlight = null,
    chosenSeat = '', map = null, routeLayer = null, planeMarker = null,
    userMarker = null, planeTimer = null, otpCountdown = null, localBookings = [];

const FALLBACK_AIRPORTS = [
 ['KHI','Karachi','Jinnah International Airport','Pakistan',24.9065,67.1608],
 ['LHE','Lahore','Allama Iqbal International Airport','Pakistan',31.5216,74.4036],
 ['ISB','Islamabad','Islamabad International Airport','Pakistan',33.5492,72.8258],
 ['PEW','Peshawar','Bacha Khan International Airport','Pakistan',33.9939,71.5146],
 ['MUX','Multan','Multan International Airport','Pakistan',30.2032,71.4191],
 ['LYP','Faisalabad','Faisalabad International Airport','Pakistan',31.3650,72.9948],
 ['UET','Quetta','Quetta International Airport','Pakistan',30.2514,66.9378],
 ['SKT','Sialkot','Sialkot International Airport','Pakistan',32.5356,74.3639],
 ['DXB','Dubai','Dubai International Airport','UAE',25.2532,55.3657],
 ['AUH','Abu Dhabi','Zayed International Airport','UAE',24.4330,54.6511],
 ['DOH','Doha','Hamad International Airport','Qatar',25.2731,51.6081],
 ['RUH','Riyadh','King Khalid International Airport','Saudi Arabia',24.9576,46.6988],
 ['JED','Jeddah','King Abdulaziz International Airport','Saudi Arabia',21.6796,39.1565],
 ['IST','Istanbul','Istanbul Airport','Turkey',41.2753,28.7519],
 ['KUL','Kuala Lumpur','Kuala Lumpur International Airport','Malaysia',2.7456,101.7099],
 ['BKK','Bangkok','Suvarnabhumi Airport','Thailand',13.6900,100.7501],
 ['LHR','London','Heathrow Airport','United Kingdom',51.4700,-0.4543],
 ['JFK','New York','John F. Kennedy International Airport','USA',40.6413,-73.7781],
 ['YYZ','Toronto','Toronto Pearson International Airport','Canada',43.6777,-79.6248],
 ['SYD','Sydney','Sydney Kingsford Smith Airport','Australia',-33.9399,151.1753]
].map(a => ({code:a[0],city:a[1],name:a[2],country:a[3],lat:a[4],lng:a[5]}));

async function api(path, body) {
  const opt = body ? {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)} : {};
  const r = await fetch(path, opt);
  return r.json();
}
function toast(t){ const el=$('toast'); el.textContent=t; el.classList.remove('hidden');
  setTimeout(()=>el.classList.add('hidden'),3600); }
const pkr = n => 'PKR ' + Number(n).toLocaleString('en-PK');
const airport = code => airports.find(a=>a.code===code);
function haversineKm(a,b,c,d){const R=6371,t=x=>x*Math.PI/180;
  const h=Math.sin(t(c-a)/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(t(d-b)/2)**2;
  return R*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));}

/* ---------- Auth ---------- */
function showAuth(which){
  $('loginForm').classList.toggle('hidden', which!=='login');
  $('registerForm').classList.toggle('hidden', which!=='register');
  $('tabLogin').classList.toggle('active', which==='login');
  $('tabRegister').classList.toggle('active', which==='register');
}
async function doLogin(e){ e.preventDefault();
  const email=$('loginEmail').value, password=$('loginPassword').value;
  try{ const r=await api('/api/auth/login',{email,password});
    if(!r.ok) return authError(r.error); enterApp(r.user);
  }catch(_){ if(email==='demo@skytrip.pk'&&password==='demo1234')
      enterApp({name:'Demo Traveller',email,mobile:'+923001234567',mobileVerified:true});
    else authError('Wrong email or password. (Demo: demo@skytrip.pk / demo1234)'); }
  return false;
}
async function doRegister(e){ e.preventDefault();
  const data={name:$('regName').value,email:$('regEmail').value,
              mobile:$('regMobile').value,password:$('regPassword').value};
  try{ const r=await api('/api/auth/register',data);
    if(!r.ok) return authError(r.error); enterApp(r.user);
    toast('Account created. Now verify your mobile number with OTP 📱');
    setTimeout(()=>showSection('mobileSec'),600);
  }catch(_){ enterApp({...data,mobileVerified:false}); }
  return false;
}
function authError(m){ $('authMsg').textContent='⚠️ '+m; $('authMsg').style.color='#b42318'; return false; }
function logout(){ location.reload(); }

async function enterApp(user){
  currentUser=user;
  $('loginView').classList.add('hidden'); $('appView').classList.remove('hidden');
  $('userName').textContent='👤 '+user.name+(user.mobileVerified?' ✅':'');
  $('otpMobile').value=user.mobile||''; $('bEmail').value=user.email||'';
  $('bMobile').value=user.mobile||''; $('bPassenger').value=user.name||'';
  const d=new Date(Date.now()+7*864e5); $('dateInp').value=d.toISOString().slice(0,10);
  $('dateInp').min=new Date().toISOString().slice(0,10);
  await loadAirports(); initMap(); searchFlights(); loadBookings();
  window.scrollTo(0,0);
}

/* ---------- Airports & search ---------- */
async function loadAirports(){
  try{ const r=await api('/api/airports'); airports=r.airports; }
  catch(_){ airports=FALLBACK_AIRPORTS; }
  const opts=airports.map(a=>`<option value="${a.code}">${a.city} (${a.code}) — ${a.country}</option>`).join('');
  $('fromSel').innerHTML=opts; $('toSel').innerHTML=opts;
  $('fromSel').value='LHE'; $('toSel').value='DXB';
  $('fromSel').onchange=$('toSel').onchange=drawRoute;
}
function swapCities(){ const f=$('fromSel').value; $('fromSel').value=$('toSel').value; $('toSel').value=f; drawRoute(); }
function quickRoute(f,t){ $('fromSel').value=f; $('toSel').value=t; searchFlights(); showSection('resultsSec'); }
function showSection(id){ $(id).scrollIntoView({behavior:'smooth'});
  if(id==='mapSec'&&map) setTimeout(()=>map.invalidateSize(),350); }

async function searchFlights(){
  const from=$('fromSel').value,to=$('toSel').value,date=$('dateInp').value,cls=$('classSel').value;
  if(from===to){ toast('From and To cities cannot be the same.'); return; }
  $('resultsTitle').textContent=`Flights: ${airport(from).city} (${from}) → ${airport(to).city} (${to}) · ${date} · ${cls}`;
  $('flightList').innerHTML='<p class="muted">Searching airlines… ✈️</p>';
  try{ const r=await api(`/api/flights?from=${from}&to=${to}&date=${date}&class=${cls}`);
    flights=r.flights;
  }catch(_){ flights=fallbackFlights(from,to,date,cls); }
  renderFlights(); drawRoute();
}
function fallbackFlights(from,to,date,cls){
  const A=airport(from),B=airport(to),km=haversineKm(A.lat,A.lng,B.lat,B.lng);
  const airlines=[['Pakistan International Airlines','PK','Boeing 777-200ER'],['Emirates','EK','Boeing 777-300ER'],
    ['Qatar Airways','QR','Airbus A350-1000'],['Turkish Airlines','TK','Airbus A330-300'],
    ['flydubai','FZ','Boeing 737 MAX 8'],['Airblue','PA','Airbus A321neo']];
  const factor=cls==='Business'?2.4:cls==='First'?3.8:1;
  return airlines.map((al,i)=>{const dur=Math.round((km/780+0.7)*60),dep=360+i*137;
    return{id:from+to+i,airline:al[0],airlineCode:al[1],flightNumber:al[1]+'-'+(210+i*37),
    from,to,date,depart:fmt(dep),arrive:fmt((dep+dur)%1440),aircraft:al[2],cabinClass:cls,
    durationMinutes:dur,stops:0,seatsLeft:9+i*11,distanceKm:Math.round(km),
    pricePkr:Math.round(((km<1200?km*22+6000:km<3500?km*30+14000:km*34+18000)+i*4200)*factor/100)*100,refundable:i%2===0,meal:true,wifi:i%3!==0};});
}
const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const durText=m=>Math.floor(m/60)+'h '+(m%60)+'m';

function renderFlights(){
  let list=[...flights];
  if($('nonstopChk').checked) list=list.filter(f=>f.stops===0);
  if($('refundChk').checked) list=list.filter(f=>f.refundable);
  const sort=$('sortSel').value;
  list.sort((a,b)=>sort==='duration'?a.durationMinutes-b.durationMinutes
                 :sort==='depart'?a.depart.localeCompare(b.depart):a.pricePkr-b.pricePkr);
  if(!list.length){ $('flightList').innerHTML='<p class="muted">No flights match these filters.</p>'; return; }
  $('flightList').innerHTML=list.map((f,i)=>`
   <div class="flight">
     <div><img class="airline-plane-img" src="img/airlines/${f.flightNumber.split('-')[0]}.jpg" alt="${f.airline} plane" loading="lazy" onerror="this.src='img/plane-dashboard.jpg'">
       <div class="airline">${window.airlineLogo?airlineLogo(f.flightNumber.split('-')[0]):''} ${f.airline}</div>
       <div class="flight-no">${f.flightNumber} · ${f.aircraft}<br>${f.cabinClass} · ${f.seatsLeft} seats left</div></div>
     <div><div class="route-line"><span>${f.from}</span>
       <span class="line"><span>✈️</span></span><span>${f.to}</span></div>
       <div class="times">🛫 ${f.depart} &nbsp;·&nbsp; ${durText(f.durationMinutes)} &nbsp;·&nbsp; 🛬 ${f.arrive}
       &nbsp;·&nbsp; ${f.distanceKm.toLocaleString()} km</div>
       <div><span class="badge ${f.stops===0?'green':''}">${f.stops===0?'Non-stop':'1 stop'}</span>
       ${f.refundable?'<span class="badge green">Refundable</span>':'<span class="badge">Non-refundable</span>'}
       ${f.meal?'<span class="badge">🍽️ Meal</span>':''}${f.wifi?'<span class="badge">📶 Wi-Fi</span>':''}
       <span class="badge">🧳 23kg</span></div></div>
     <div><div class="price">${pkr(f.pricePkr)}</div><div class="flight-no">per passenger</div></div>
     <button class="btn primary" onclick="openBooking('${f.id}')">Book Now</button>
   </div>`).join('');
}

/* ---------- Realistic map + current location ---------- */
function initMap(){
  if(map||typeof L==='undefined') return;
  map=L.map('map').setView([28,62],4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
  airports.forEach(a=>{
    L.marker([a.lat,a.lng]).addTo(map)
     .bindPopup(`<b>${a.city} (${a.code})</b><br>${a.name}<br>${a.country}
       <br><button onclick="setDestination('${a.code}')">Fly to ${a.city}</button>`);
  });
  drawRoute();
}
function setDestination(code){ $('toSel').value=code; searchFlights(); toast('Destination set: '+airport(code).city); }
function arcPoints(A,B){
  const pts=[],mx=(A.lat+B.lat)/2,my=(A.lng+B.lng)/2;
  const dx=B.lat-A.lat,dy=B.lng-A.lng,dist=Math.hypot(dx,dy);
  const cx=mx-dy*0.18,cy=my+dx*0.18;
  for(let i=0;i<=60;i++){const t=i/60;
    pts.push([(1-t)*(1-t)*A.lat+2*(1-t)*t*cx+t*t*B.lat,
              (1-t)*(1-t)*A.lng+2*(1-t)*t*cy+t*t*B.lng]);}
  return pts;
}
function drawRoute(){
  if(!map) return;
  const A=airport($('fromSel').value),B=airport($('toSel').value);
  if(!A||!B) return;
  if(routeLayer) routeLayer.remove(); if(planeMarker) planeMarker.remove();
  clearInterval(planeTimer);
  const pts=arcPoints(A,B);
  routeLayer=L.polyline(pts,{color:'#0077c8',weight:3.5,dashArray:'8 7'}).addTo(map);
  map.fitBounds(routeLayer.getBounds().pad(0.18));
  const icon=L.divIcon({className:'',html:'<div class="plane-icon">✈️</div>',iconSize:[30,30]});
  planeMarker=L.marker(pts[0],{icon}).addTo(map);
  let i=0; planeTimer=setInterval(()=>{ i=(i+1)%pts.length; planeMarker.setLatLng(pts[i]); },90);
  const km=Math.round(haversineKm(A.lat,A.lng,B.lat,B.lng));
  $('routeInfo').textContent=`✈️ ${A.city} → ${B.city}: ${km.toLocaleString()} km · approx ${durText(Math.round((km/780+0.7)*60))}`;
}
function useMyLocation(){
  if(!navigator.geolocation){ toast('Geolocation is not supported in this browser.'); return; }
  toast('Finding your current location… 📍');
  navigator.geolocation.getCurrentPosition(async pos=>{
    const {latitude:lat,longitude:lng,accuracy}=pos.coords;
    if(map){ if(userMarker) userMarker.remove();
      userMarker=L.circleMarker([lat,lng],{radius:10,color:'#fff',weight:3,fillColor:'#1b8fe0',fillOpacity:1})
        .addTo(map).bindPopup(`📍 You are here<br>${lat.toFixed(4)}, ${lng.toFixed(4)}<br>Accuracy ±${Math.round(accuracy)} m`).openPopup();
      L.circle([lat,lng],{radius:accuracy,color:'#1b8fe0',fillOpacity:.12}).addTo(map);
      map.setView([lat,lng],7);
    }
    let near=null,dist=0;
    try{ const r=await api(`/api/nearest?lat=${lat}&lng=${lng}`); near=r.airport; dist=r.distanceKm; }
    catch(_){ let best=1e18; airports.forEach(a=>{const d=haversineKm(lat,lng,a.lat,a.lng);
      if(d<best){best=d;near=a;}}); dist=Math.round(best); }
    $('fromSel').value=near.code;
    $('locationLine').textContent=`📍 Your location: ${lat.toFixed(3)}, ${lng.toFixed(3)} · Nearest airport: ${near.city} (${near.code}), ${dist} km away — set as your departure city.`;
    $('nearestInfo').textContent=`📍 Nearest airport: ${near.city} (${near.code}) — ${dist} km`;
    toast(`Nearest airport: ${near.city} (${near.code}) 📍`);
    drawRoute(); showSection('mapSec');
  },err=>toast('Location permission denied. Please allow location access in the browser.'),
  {enableHighAccuracy:true,timeout:12000});
}

/* ---------- Visa portal ---------- */
function fillVisaSample(){
  const iso=d=>d.toISOString().slice(0,10),now=Date.now();
  $('vName').value=(currentUser?currentUser.name:'MUHAMMAD HARMAN').toUpperCase();
  $('vPassport').value='AB1234567'; $('vNumber').value='VISA-2026-884120';
  $('vCountry').value='UAE'; $('vType').value='Tourist';
  $('vIssue').value=iso(new Date(now-20*864e5));
  $('vExpiry').value=iso(new Date(now+160*864e5));
  $('vTravel').value=$('dateInp').value||iso(new Date(now+7*864e5));
}
async function verifyVisa(e){ e.preventDefault();
  const data={fullName:$('vName').value,passport:$('vPassport').value,visaNumber:$('vNumber').value,
    country:$('vCountry').value,visaType:$('vType').value,issueDate:$('vIssue').value,
    expiryDate:$('vExpiry').value,travelDate:$('vTravel').value};
  let r;
  try{ r=await api('/api/visa/verify',data); }
  catch(_){ const ok=/^[A-Z]{2}\d{7}$/i.test(data.passport)&&data.expiryDate>=data.travelDate;
    r={valid:ok,status:ok?'VALID / APPROVED':'REJECTED',reference:'VISA-DEMO1234',
       daysRemaining:Math.round((new Date(data.expiryDate)-Date.now())/864e5),
       message:ok?'Visa verified successfully. You are cleared to travel.':'Visa could not be verified.',
       checks:[(ok?'PASS: ':'FAIL: ')+'Passport + expiry checked']}; }
  $('visaResult').innerHTML=`
   <div class="result-box ${r.valid?'ok':'bad'}">
     <h4>${r.valid?'✅':'❌'} ${r.status}</h4>
     <p>${r.message}</p>
     <p><b>Verification reference:</b> ${r.reference} &nbsp;·&nbsp;
        <b>Days remaining:</b> ${r.daysRemaining} &nbsp;·&nbsp;
        <b>Country:</b> ${data.country} (${data.visaType})</p>
     <ul>${r.checks.map(c=>`<li>${c.startsWith('PASS')?'✅':'❌'} ${c.slice(6)}</li>`).join('')}</ul>
     ${r.valid?'<button class="btn primary" onclick="showSection(\'resultsSec\')">Visa OK — Book my flight →</button>':''}
   </div>`;
  if(r.valid) $('templatePreview').innerHTML=visaTemplate(data,r);
  return false;
}
function visaTemplate(d,r){ return `<div class="result-box ok"><h4>🛂 Visa Approval Template</h4>
  <p><b>${d.fullName}</b> · Passport ${d.passport.toUpperCase()} · ${d.country} ${d.visaType} Visa<br>
  Reference <b>${r.reference}</b> · Valid until ${d.expiryDate} · Status <b>${r.status}</b></p></div>`; }

/* ---------- Mobile OTP ---------- */
async function sendOtp(){
  const mobile=$('otpMobile').value.trim();
  if(!mobile) return toast('Enter your mobile number first.');
  try{ const r=await api('/api/auth/send-otp',{mobile});
    if(!r.ok) return otpError(r.error);
    $('otpMsg').style.color='#066a4d';
    $('otpMsg').innerHTML=`✅ OTP sent to ${mobile}. <b>Demo code: ${r.demoOtp}</b> (in the live project this is sent by SMS)`;
  }catch(_){ const code=String(Math.floor(100000+Math.random()*900000));
    sessionStorage.setItem('demoOtp',code);
    $('otpMsg').innerHTML=`✅ Demo OTP: <b>${code}</b>`; }
  let s=300; clearInterval(otpCountdown);
  otpCountdown=setInterval(()=>{ s--; $('otpTimer').textContent=`⏳ OTP expires in ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
    if(s<=0){clearInterval(otpCountdown);$('otpTimer').textContent='OTP expired — send again.';} },1000);
}
async function verifyOtp(){
  const mobile=$('otpMobile').value.trim(),otp=$('otpCode').value.trim();
  try{ const r=await api('/api/auth/verify-otp',{mobile,otp});
    if(!r.ok) return otpError(r.error);
  }catch(_){ if(otp!==sessionStorage.getItem('demoOtp')) return otpError('Wrong OTP code.'); }
  clearInterval(otpCountdown); $('otpTimer').textContent='✅ Verified';
  $('otpMsg').style.color='#066a4d'; $('otpMsg').textContent='✅ Mobile number verified successfully!';
  if(currentUser){currentUser.mobileVerified=true;$('userName').textContent='👤 '+currentUser.name+' ✅';}
  toast('Mobile verified ✅');
}
function otpError(m){ $('otpMsg').style.color='#b42318'; $('otpMsg').textContent='⚠️ '+m; }

/* ---------- Booking, seats, payment ---------- */
function openBooking(id){
  selectedFlight=flights.find(f=>f.id===id); chosenSeat='';
  $('chosenSeatLabel').textContent=''; $('boardingPassBox').innerHTML='';
  $('bookingForm').classList.remove('hidden'); $('bookMsg').textContent='';
  const f=selectedFlight;
  $('modalFlight').innerHTML=`<div class="flight" style="margin:0">
    <div><div class="airline">${f.airline}</div><div class="flight-no">${f.flightNumber} · ${f.aircraft}</div></div>
    <div><div class="route-line"><span>${f.from}</span><span class="line"><span>✈️</span></span><span>${f.to}</span></div>
    <div class="times">${f.date} · 🛫 ${f.depart} · 🛬 ${f.arrive} · ${f.cabinClass}</div></div>
    <div class="price">${pkr(f.pricePkr)}</div><div></div></div>`;
  buildSeatMap(f); updatePriceBox();
  $('bookingModal').classList.remove('hidden');
}
function buildSeatMap(f){
  let seed=[...f.flightNumber].reduce((s,c)=>s+c.charCodeAt(0),0);
  const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
  let html='<div></div>'+['A','B','C','','D','E','F'].map(c=>`<b style="text-align:center">${c}</b>`).join('');
  for(let row=1;row<=12;row++){ html+=`<b style="align-self:center">${row}</b>`;
    for(const col of ['A','B','C','|','D','E','F']){
      if(col==='|'){html+='<div class="aisle"></div>';continue;}
      const seat=row+col,taken=rnd()<0.34;
      html+=`<button type="button" class="seat ${taken?'taken':''}" ${taken?'disabled':''}
        onclick="pickSeat(this,'${seat}')">${seat}</button>`;}}
  $('seatMap').innerHTML=html;
}
function pickSeat(el,seat){ document.querySelectorAll('#seatMap .seat.chosen')
    .forEach(s=>s.classList.remove('chosen'));
  el.classList.add('chosen'); chosenSeat=seat;
  $('chosenSeatLabel').textContent='— Seat '+seat+' selected'; }
function totalPrice(){ const pax=Number($('paxSel').value);
  return selectedFlight.pricePkr*pax+Number($('bBag').value); }
function updatePriceBox(){ if(!selectedFlight)return; const pax=Number($('paxSel').value);
  const tax=Math.round(selectedFlight.pricePkr*pax*0.12);
  $('priceBox').innerHTML=`Fare (${pax} passenger${pax>1?'s':''}): <b>${pkr(selectedFlight.pricePkr*pax)}</b><br>
   Taxes &amp; fees (included estimate): ${pkr(tax)}<br>
   Extra baggage: ${pkr(Number($('bBag').value))}<br>
   <b>Total payable: ${pkr(totalPrice())}</b>`; }
function closeModal(){ $('bookingModal').classList.add('hidden'); }

async function confirmBooking(e){ e.preventDefault();
  if(!chosenSeat){ $('bookMsg').style.color='#b42318';
    $('bookMsg').textContent='⚠️ Please select a seat first.'; return false; }
  const f=selectedFlight;
  const data={email:$('bEmail').value,passenger:$('bPassenger').value,
    flightNumber:f.flightNumber,airline:f.airline,from:f.from,to:f.to,date:f.date,
    depart:f.depart,seat:chosenSeat,cabinClass:f.cabinClass,totalPkr:totalPrice(),
    passengers:Number($('paxSel').value),cardNumber:$('bCard').value};
  let booking;
  try{ const r=await api('/api/bookings',data);
    if(!r.ok){ $('bookMsg').style.color='#b42318'; $('bookMsg').textContent='⚠️ '+r.error; return false; }
    booking=r.booking;
  }catch(_){ booking={...data,pnr:Math.random().toString(36).slice(2,8).toUpperCase(),
    gate:'Gate 7',terminal:'Terminal 1',status:'CONFIRMED'}; localBookings.push(booking); }
  $('bookingForm').classList.add('hidden');
  $('modalTitle').textContent='🎉 Booking confirmed!';
  $('boardingPassBox').innerHTML=boardingPass(booking)+
    `<div class="row"><button class="btn primary" onclick="window.print()">🖨️ Print Boarding Pass</button>
     <button class="btn light" onclick="closeModal();showSection('bookingsSec')">View My Bookings</button></div>`;
  $('templatePreview').innerHTML=boardingPass(booking)+eticket(booking)+invoice(booking);
  toast('Booking confirmed 🎉 PNR: '+booking.pnr); loadBookings();
  return false;
}
function boardingPass(b){ return `<div class="boarding-pass">
  <div class="bp-main"><div class="airline">✈️ ${b.airline} — Boarding Pass</div>
    <div class="bp-route">${b.from} → ${b.to}</div>
    <div class="bp-grid">
      <div>Passenger<b>${b.passenger}</b></div><div>Flight<b>${b.flightNumber}</b></div>
      <div>Date<b>${b.date}</b></div><div>Departure<b>${b.depart}</b></div>
      <div>Seat<b>${b.seat}</b></div><div>Class<b>${b.cabinClass}</b></div>
      <div>Gate<b>${b.gate}</b></div><div>Terminal<b>${b.terminal}</b></div>
      <div>Status<b>${b.status}</b></div></div></div>
  <div class="bp-side"><div>PNR / Booking Ref</div><h2>${b.pnr}</h2>
    <div class="barcode">||||| || ||||| | ||</div><p>Boarding closes 45 min<br>before departure.</p></div></div>`; }
function eticket(b){ return `<div class="result-box ok"><h4>✈️ E-Ticket Template</h4>
  <p><b>${b.passenger}</b> · ${b.airline} ${b.flightNumber} · ${b.from} → ${b.to} · ${b.date} ${b.depart}<br>
  PNR <b>${b.pnr}</b> · Seat ${b.seat} · ${b.cabinClass} · Baggage 23kg + 7kg cabin ·
  Report at airport 3 hours before international departure.</p></div>`; }
function invoice(b){ return `<div class="result-box"><h4>🧾 Invoice / Receipt Template</h4>
  <p>Invoice for PNR <b>${b.pnr}</b> · ${b.passengers} passenger(s)<br>
  Total paid: <b>${pkr(b.totalPkr)}</b> · Payment: Card · Status: <b>PAID</b></p></div>`; }

/* ---------- My bookings / check-in / cancel ---------- */
async function loadBookings(){
  if(!currentUser) return;
  let list=localBookings;
  try{ const r=await api('/api/bookings?email='+encodeURIComponent(currentUser.email));
    if(r.bookings&&r.bookings.length) list=r.bookings; }catch(_){}
  if(!list.length) return;
  $('bookingList').innerHTML=list.map(b=>`<div class="booking-row">
    <div><b>${b.airline} ${b.flightNumber}</b> · ${b.from} → ${b.to}<br>
    <span class="muted">${b.passenger} · ${b.date} ${b.depart} · Seat ${b.seat} · ${pkr(b.totalPkr)}</span></div>
    <div><span class="badge ${b.status==='CANCELLED'?'red':'green'}">${b.status}</span>
    <span class="badge">PNR ${b.pnr}</span>
    ${b.status!=='CANCELLED'?`<button class="btn danger" onclick="cancelBooking('${b.pnr}')">Cancel</button>`:''}
    </div></div>`).join('');
}
async function cancelBooking(pnr){
  if(!confirm('Cancel booking '+pnr+'?')) return;
  try{ const r=await api('/api/bookings/cancel',{pnr}); toast(r.message||r.error); }
  catch(_){ localBookings.forEach(b=>{if(b.pnr===pnr)b.status='CANCELLED';}); toast('Booking cancelled.'); }
  loadBookings();
}
async function doCheckIn(){
  const pnr=$('ciPnr').value.trim(),lastName=$('ciLast').value.trim();
  try{ const r=await api('/api/checkin',{pnr,lastName});
    $('ciMsg').style.color=r.ok?'#066a4d':'#b42318';
    $('ciMsg').textContent=(r.ok?'✅ ':'⚠️ ')+(r.message||r.error);
    if(r.ok) $('templatePreview').innerHTML=boardingPass(r.booking);
  }catch(_){ const b=localBookings.find(x=>x.pnr===pnr.toUpperCase());
    $('ciMsg').textContent=b?'✅ Checked in successfully.':'⚠️ Booking not found.'; }
  loadBookings();
}
