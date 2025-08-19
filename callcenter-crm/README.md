# Call Center CRM (Node.js + MySQL + Vanilla JS)

A minimal but complete **MVP** CRM for call centers with:
- JWT auth, role-based access (Admin, Supervisor, Agent)
- Customers, Tickets, Call Logs
- Omnichannel-style Inbox (web chat demo, WhatsApp/E-mail placeholders)
- Live updates via Socket.IO
- Vanilla JS frontend (Bootstrap) + REST APIs

> This is a starting point. You can plug your own telephony/WhatsApp/email providers.

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env
# Fill in DB credentials, JWT secret, etc.
npm install
npm run db:init   # creates tables
npm run dev       # start API on http://localhost:8000
```

### 2) Frontend (static files)
Open `frontend/public/index.html` in Live Server or serve via backend's static hosting:
```bash
# from backend/ (optional convenience static host)
npm run dev
# visit http://localhost:8000 (serves /frontend/public)
```

### 3) Login
- Default admin user is created by `npm run db:init`:
  - email: `admin@crm.local`
  - password: `admin123`

### 4) WhatsApp / Email
- `services/whatsapp.service.js` and `services/email.service.js` hold integration stubs.
- Configure `.env` then implement your provider specifics.

### 5) Folder Structure
```
callcenter-crm/
├─ backend/          # Express API + Sequelize + Socket.IO
└─ frontend/         # Vanilla JS + Bootstrap UI
```

## Notes
- For production, use a process manager (PM2), reverse proxy (Nginx), HTTPS, helmets, and real DB backups.
- This repo is starter-quality; extend schemas, validations, and security per your needs.
