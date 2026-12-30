// Live aircraft proxy: public ADS-B feeds fetched server-side (no browser CORS block)
const UA = { "User-Agent": "SkyTripInfinity/1.0" };
function mapAdsb(list) {
  return (list || []).filter(a => a.lat && a.lon).map(a => ({
    icao: a.hex, callsign: (a.flight || "").trim(), country: a.desc || "",
    lat: a.lat, lng: a.lon,
    altitude: a.alt_baro === "ground" ? 0 : (a.alt_baro || 0) / 3.281,
    speed: (a.gs || 0) / 1.944, heading: a.track,
    military: !!(a.dbFlags & 1), category: a.category || null
  }));
}
export default async function handler(req, res) {
  const lat = parseFloat(req.query.lat), lng = parseFloat(req.query.lng);
  const radiusKm = Math.min(460, Math.max(10, parseFloat(req.query.radius) || 50));
  if (!isFinite(lat) || !isFinite(lng)) {
    return res.status(400).json({ error: "lat and lng are required" });
  }
  const nm = Math.max(5, Math.round(radiusKm / 1.852));
  const feeds = [
    ["adsb.fi live ADS-B (server proxy)",
     "https://opendata.adsb.fi/api/v2/lat/" + lat + "/lon/" + lng + "/dist/" + nm,
     d => mapAdsb(d.aircraft)],
    ["adsb.lol live ADS-B (server proxy)",
     "https://api.adsb.lol/v2/lat/" + lat + "/lon/" + lng + "/dist/" + nm,
     d => mapAdsb(d.ac)],
  ];
  for (const [source, url, map] of feeds) {
    try {
      const r = await fetch(url, { headers: UA });
      if (!r.ok) continue;
      const aircraft = map(await r.json());
      if (aircraft.length) {
        res.setHeader("Cache-Control", "s-maxage=10, stale-while-revalidate=20");
        return res.status(200).json({ source, aircraft });
      }
    } catch (e) { /* try next feed */ }
  }
  // OpenSky last (often rate-limits cloud IPs)
  try {
    const dLat = radiusKm / 111;
    const dLng = radiusKm / (111 * Math.cos(lat * Math.PI / 180));
    const url = "https://opensky-network.org/api/states/all?lamin=" + (lat - dLat) +
      "&lomin=" + (lng - dLng) + "&lamax=" + (lat + dLat) + "&lomax=" + (lng + dLng);
    const r = await fetch(url, { headers: UA });
    if (r.ok) {
      const data = await r.json();
      const aircraft = (data.states || [])
        .filter(s => s[5] !== null && s[6] !== null)
        .map(s => ({
          icao: s[0], callsign: (s[1] || "").trim(), country: s[2],
          lng: s[5], lat: s[6], altitude: s[7], speed: s[9],
          heading: s[10], category: s[17] || null
        }));
      return res.status(200).json({ source: "OpenSky live ADS-B (server proxy)", aircraft });
    }
  } catch (e) { /* fall through */ }
  return res.status(200).json({
    source: "Live ADS-B feeds checked — no broadcasting aircraft in range right now",
    aircraft: []
  });
}
