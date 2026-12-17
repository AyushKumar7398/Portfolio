# Ayush Kumar — Portfolio

Personal portfolio website with a working contact form (validation + email + DB save).

## Features
- Responsive portfolio sections: Hero, About, Projects, Skills, Contact
- Dark/Light mode toggle (saved in `localStorage`)
- Contact form with client-side + server-side validation
- `POST /contact` Express API (JSON)
- Email notification via Nodemailer (Gmail SMTP)
- Contact messages stored in SQLite

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- DB: SQLite (`better-sqlite3`)
- Email: Nodemailer, dotenv

## Project Structure
- `portfolio/` — frontend (`index.html`, `style.css`, `scripts.js`, `asset/`)
- `portfolio-server/` — backend (`server.js`, `db.js`)

## Setup (Local)
### Backend
```bash
cd portfolio-server
npm install
Create portfolio-server/.env:
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_TO=yourgmail@gmail.com
PORT=3000
Run:node server.js
Frontend
Open portfolio/index.html with Live Server (or browser). Form posts to http://localhost:3000/contact.
Note
Do not commit .env, node_modules, or contact.db.

