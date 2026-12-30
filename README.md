# SkyTrip Infinity — Online Flight Booking System

A realistic, next-generation flight booking web project, implementable in Pakistan and other countries.

**Live site:** https://skytrip-flight-booking.vercel.app

## Features

- Flight search with market-level ticket prices, seat selection, payment, PNR, check-in, boarding pass and e-ticket
- 40 airport cities with live map, current location and nearest airport
- Ticket journey in strict order:
  1. Ticket Registration (name, CNIC, phone; account email applies automatically)
  2. Visa Verification or New Visa Order, plus a separate Get Visa side panel (issuer + applicant information)
  3. Airport Verification Online
  4. NADRA Pakistan Verification (two-stage live camera + fingerprint demonstration; Citizen vs Resident vs Neither result)
  5. Final QR Travel Pass with all booker information
- Document Guard: CNIC front/back, passport and visa images are checked on-device; wrong images are rejected, never falsely verified. Visa Copy is optional.
- Visa Market: seller/buyer information, live negotiation chat, manager monitor and fraud verification
- Advanced / Infinity tools: Live Sky Radar, Live Aircraft Sensor (airplanes, fighter jets and drones overhead, live ADS-B data via `api/aircraft.js`), AI Trip Brain, live weather, prayer times with Qibla, AR airport guide, Digital Travel Twin, SOS, Global Client Mode, live currency rates
- Proper English UI, one-line menu, dark/light mode, mobile bottom navigation

## Run locally

Open `index.html` in a browser, or deploy the folder to Vercel (the `api/aircraft.js` serverless function powers the live aircraft sensor).

Note: images and background videos are not included in this repository upload; the live site serves the complete experience. Visa, NADRA and payment flows are student-project demonstrations, not connected to a real embassy, NADRA or payment gateway.
