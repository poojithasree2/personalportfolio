# Poojitha Sree Avulapati — Personal Portfolio

Full-stack personal portfolio built with **React** (frontend), **Node.js / Express** (backend), and **MongoDB** (database).

---

## 📁 Project Structure

```
portfolio/
├── server/
│   └── index.js          ← Express API + MongoDB seed
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js / index.css
│       └── components/
│           ├── Cursor.js
│           ├── Navbar.js / .css
│           ├── Hero.js / .css
│           ├── About.js / .css
│           ├── Skills.js / .css
│           ├── Projects.js / .css
│           ├── Certs.js / .css
│           ├── Experience.js / .css
│           ├── Contact.js / .css
│           └── Footer.js
├── package.json           ← root (server deps)
├── .env.example
└── README.md
```

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js ≥ 18
- MongoDB running locally **or** a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 2. Clone & install
```bash
git clone <your-repo-url>
cd portfolio

# Install root (server) deps
npm install

# Install React client deps
cd client && npm install && cd ..
```

### 3. Configure environment
```bash
cp .env.example .env
# Edit .env and set MONGO_URI to your MongoDB connection string
```

### 4. Run in development
```bash
# Runs both server (port 5000) and React dev server (port 3000) concurrently
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 5. Build for production
```bash
npm run build      # builds React into client/build/
npm start          # serves everything from port 5000
```

---

## 🌐 Deploying

### Netlify (frontend only)
1. `npm run build`
2. Drag `client/build/` to [netlify.com/drop](https://netlify.com/drop)

### Render / Railway (full-stack)
1. Push the whole repo to GitHub
2. Create a new **Web Service**, set build command: `npm run install-all && npm run build`  
   Start command: `npm start`
3. Add `MONGO_URI` and `NODE_ENV=production` environment variables

### Vercel
1. Import repo on [vercel.com](https://vercel.com)
2. Set Root Directory to `/` and Override commands if needed
3. Add `MONGO_URI` env var in project settings

---

## 🔌 API Endpoints

| Method | Route           | Description                     |
|--------|----------------|---------------------------------|
| GET    | /api/projects  | Returns all projects            |
| GET    | /api/projects/:id | Returns a single project     |
| GET    | /api/certs     | Returns all certifications      |
| POST   | /api/contact   | Saves a contact form message    |

---

## ✏️ Customisation

- **Add/edit projects** — Update seed data in `server/index.js` or insert directly into MongoDB
- **Change colors** — Edit CSS variables in `client/src/index.css`
- **Add sections** — Create a new `Component.js + Component.css` in `client/src/components/` and import it in `App.js`

---

Built with ❤️ by Poojitha Sree Avulapati
