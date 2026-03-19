# East Africa Cyber Security Consortium (EACSC)
Regional Coordination Portal

## Overview
The EACSC portal is a digital platform for regional coordination and information sharing across the East African Community. 

## Technical Architecture
- **Frontend**: React + Vite
- **Styling**: Tailwind CSS / Vanilla CSS
- **Icons**: Lucide React

## Setup & Deployment

### Local Development
```bash
npm install
npm run dev
```

### Server Deployment (Docker)
To ensure the site runs the same on any server, use Docker:
```bash
docker-compose up --build -d
```

## Content Management (How to update the live site)
Since this is an MVP without a live database, updates are done through a simple "Export" workflow:

1.  **Access Admin**: Go to `/admin` (Default Password: `eacsc2026`).
2.  **Make Changes**: Add news items, update the gallery, or change contact info.
3.  **Export Config**: Click the **EXPORT CONFIG** button in the top right. This downloads a `siteContent.js` file.
4.  **Update Source**: Replace the existing file at `src/data/siteContent.js` with the one you just downloaded.
5.  **Push Changes**: Commit and push the updated file to GitHub. The live site will automatically update.

---
© 2026 East Africa Cyber Security Consortium | Regional Hub
