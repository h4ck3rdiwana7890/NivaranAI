# Nivaran iGMS — Bhopal Grievance Root-Cause & Repeat-Complaint Prevention Portal

An AI-assisted civic and enterprise grievance triage engine built for **Bhopal District** (covering Govindpura Industrial Area, MP Nagar, Kolar Road, BHEL Township, Rani Kamlapati Station Road, and Arera Colony).

## Core Capabilities
- **Multilingual Normalization:** Processes citizen grievances in Hindi, Hinglish, and English across BMC Water/PHE, PWD Roads, BMC Sewage, MPPKVVCL, and MPOnline.
- **30-Day Repeat-Complaint Detection:** Cross-checks incoming tickets against closed ward records to catch recurring issues closed prematurely.
- **Systemic Root-Cause Extraction:** Maps surface symptoms (e.g., recurring road potholes) to underlying causes (blocked roadside stormwater drains).
- **Mandatory Auto-Close Guardrails:** Locks premature ticket closure until geo-tagged verification, pressure/telemetry logs, or citizen OTP sign-off is completed.
- **Bulk Ward Clustering:** Groups multi-ward CSV/text complaints into actionable root-cause clusters.

## Security & Testing
- Strict `Content-Security-Policy`, XSS HTML escaping, `sessionStorage` credential isolation, and `x-goog-api-key` header authentication (zero URL query exposure).
- Run automated unit tests via Node.js:
  ```bash
  npm test
  
