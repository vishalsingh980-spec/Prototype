# Medanta Patient & Caregiver App Prototype

## What this is

A browser-first MVP that demonstrates the Medanta three-sided platform (Patient / Caregiver / Doctor).

- Appointment booking and cancellation flow
- Vitals tracking and AI-style anomaly alerts
- Lab report entry with AI plain-language summary
- Medication adherence + caregiver escalation simulation
- Shareable encoded URL state + localStorage persistence

## How to run

1. Open `index.html` in a browser (Chrome, Edge, Firefox).

   - Option A (direct): double-click the file in Explorer.
   - Option B (browser open): `Ctrl+O` -> select `index.html`.
   - Option C (local server, recommended for URL share): from `c:\Prototype` run `python -m http.server 8000`, then visit `http://localhost:8000`.

2. Click `Load Hypothetical Demo Data` to populate full patient/caregiver/doctor sample outcomes with variation.
3. Select a persona: Patient, Caregiver, or Doctor.
4. Book an appointment and progress to check-in.
5. Add vitals and lab reports, check AI-generated insights.
6. Schedule medications and observe adherence/escalation.
7. Build a shareable link (copied to clipboard automatically if supported).

## How share works

- State is serialized to JSON and encoded in URL query `?state=<base64>`.
- Opening the link restores all app data on load.
- Local storage also holds the latest state for persistence.

## Developer notes

- No backend; everything works in the browser.
- For real product, swap in API calls to Medanta platform services (FHIR/Kafka hub).
- Add authentication, notification hub, and role-based secure data in next iteration.

