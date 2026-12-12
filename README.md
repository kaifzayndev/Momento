# Momento — Fine-Art Photography Exhibition & Curated Gallery Platform

A full-stack **MERN** (MongoDB Atlas, Express, React 19, Node.js) fine-art photography gallery and exhibition management system.

Momento presents a curated collection of high-resolution masterworks in a **pure dark aesthetic**, featuring full-bleed exhibition plinths, multi-density layout modes, direct lossless downloads, user collection curation, JWT-authenticated roles, and an **Administration Dashboard** backed by MongoDB Atlas.

---

## ✨ Features

### 👤 Exhibition & Gallery Features
- **🖼️ Curated Masterworks**: 24 fine-art photographs spanning 10 disciplines: *Nature*, *Architecture*, *Travel*, *Animals*, *People*, *Street*, *Ocean*, *Astrophotography*, *Minimalism*, and *Aerial*.
- **🎛️ Multi-Density Exhibition Switcher**:
  - **⊞ Editorial Mode**: Balanced 3-column museum showcase.
  - **⊟ Compact Mode**: Dense 4-column fine-art grid for rapid catalog browsing.
  - **▥ Panoramic Mode**: Wide 2-column landscape presentation.
- **🔍 Real-Time Live Filtering**: Instant search across titles, photographers, locations, and descriptions coupled with category pill selectors.
- **⬇️ Direct Export**: One-click high-resolution downloads with visual confirmation.
- **❤️ Favourites & Collections (`/collection`)**: Personal space synced to the user's MongoDB profile (`favorites` & `likedPhotos`).
- **📄 Photo Detail Inspection (`/photo/:id`)**: High-res view featuring metadata, artist details, location, like counters, and related works.

### 🛡️ Administration Dashboard (`/admin`)
- **🔐 Unified Authentication Portal**: Role-based login for **Users** and **Administrators** (`admin@bwu.edu` / `admin123`) backed by JWT and `bcryptjs`.
- **📊 Real-Time Metric Cards**:
  - **Total Gallery Photos**: Live catalog count.
  - **👥 Our Users**: Modal listing registered users, roles, and last login timestamps from MongoDB.
  - **📸 Photographers**: Modal showcasing featured photographers, locations, total likes, and photo strips.
  - **👍 Total Likes**: Aggregate likes across the catalog.
- **🔎 Search, Filter & Multi-Sort**: Search by title, photographer, or location; filter by category; sort by newest, oldest, likes, or title.
- **✏️ Full CRUD Management**: Add, edit, and delete gallery photos persisted in MongoDB Atlas.
- **📱 Responsive View Switcher**: `Auto` (Table on desktop, Cards on mobile), `Table`, or `Cards`.

---

## 🛠️ Tech Stack

![MongoDB](https://img.shields.io/badge/MongoDB%20Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router%20v6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

- **Frontend (`client/`)**: React 19, React Router v6, Pure CSS3 (Custom Properties, Grid, Flexbox, Glassmorphism), Jest & React Testing Library
- **Backend (`server/`)**: Node.js, Express 4, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, Helmet, CORS, Morgan, `dotenv`
- **Database**: MongoDB Atlas (`momento` database)

---

## 📁 Project Structure

```text
gallery-system/
├── client/                         # React frontend
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.jsx       # Search, category pills & favourite filter
│   │   │   ├── Footer.jsx          # Footer with brand reload trigger
│   │   │   ├── Header.jsx          # Floating navbar & user menu
│   │   │   ├── ImageCard.jsx       # Full-bleed card with HUD & actions
│   │   │   └── ScrollToTop.jsx     # Route transition scroll reset
│   │   ├── data/
│   │   │   └── galleryData.js      # Offline/test fallback catalog (24 photos)
│   │   ├── pages/
│   │   │   ├── AdminPage.jsx       # Admin dashboard, modals & CRUD
│   │   │   ├── DetailPage.jsx      # Single photo detail & related works
│   │   │   ├── GalleryPage.jsx     # Main gallery & view density switcher
│   │   │   ├── LoginPage.jsx       # Unified User & Admin login portal
│   │   │   └── MyCollectionPage.jsx# Personal favourites & liked photos
│   │   ├── utils/
│   │   │   ├── api.js              # Fetch client for /api/* endpoints
│   │   │   └── downloadHelper.js   # Image download utility
│   │   ├── App.css                 # Theme tokens, layout & component styles
│   │   ├── App.jsx                 # Root router, auth & photo state
│   │   ├── App.test.js             # Jest & React Testing Library suite
│   │   ├── index.css               # Base resets & dark theme variables
│   │   ├── index.js                # React DOM entry point
│   │   └── setupTests.js           # Jest setup
│   └── package.json                # Client dependencies & proxy to :5000
├── server/                         # Express + MongoDB Atlas API
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js               # Mongoose connection to MongoDB Atlas
│   │   │   └── seed.js             # Auto-seeds 24 photos & default admin
│   │   ├── controllers/
│   │   │   ├── authController.js   # Login, user list & preferences
│   │   │   └── photoController.js  # Photo CRUD & like toggling
│   │   ├── data/
│   │   │   └── seedPhotos.js       # Initial 24-photo seed dataset
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js   # JWT verification & admin guard
│   │   │   └── errorHandler.js     # Centralized JSON error handler
│   │   ├── models/
│   │   │   ├── Photo.js            # Photo Mongoose schema
│   │   │   └── User.js             # User Mongoose schema
│   │   ├── routes/
│   │   │   ├── auth.routes.js      # /api/auth routes
│   │   │   ├── health.routes.js    # /api/health status & DB state
│   │   │   └── photo.routes.js     # /api/photos routes
│   │   ├── app.js                  # Express app, CORS & route mounting
│   │   └── server.js               # DB connect, seed & HTTP server entry
│   ├── .env.example                # Environment variable template
│   └── package.json                # Server dependencies & scripts
├── .gitignore
├── LICENSE                         # MIT License
├── PROJECT_REPORT.md               # Code & architecture project report
├── package.json                    # Root monorepo scripts
└── README.md                       # Project documentation
```

---

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | API health & MongoDB connection state |
| `GET` | `/api/photos` | Public | Fetch all gallery photos |
| `GET` | `/api/photos/:id` | Public | Fetch a single photo by numeric ID |
| `POST` | `/api/photos` | Admin | Create a new photo |
| `PUT` | `/api/photos/:id` | Admin | Update photo details |
| `DELETE` | `/api/photos/:id` | Admin | Delete a photo |
| `PATCH` | `/api/photos/:id/like` | Public / User | Increment or decrement photo likes |
| `POST` | `/api/auth/login` | Public | Authenticate User or Admin and return JWT |
| `GET` | `/api/auth/users` | Admin | List registered users |
| `PATCH` | `/api/auth/preferences` | User | Sync `favorites` and `likedPhotos` |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A **MongoDB Atlas** cluster (or local MongoDB URI)

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment Variables
Copy `server/.env.example` to `server/.env` and set your values:
```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3001
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/momento?retryWrites=true&w=majority
JWT_SECRET=your-strong-secret-key
```

### 3. Run Backend & Frontend
Start the Express API (auto-seeds 24 photos + default admin on first run):
```bash
npm run server
```
In a separate terminal, start the React client:
```bash
npm run client
```

---

## 📜 Available Root Scripts

| Command | Description |
| :--- | :--- |
| `npm run install:all` | Installs dependencies for both `client/` and `server/` |
| `npm run server` | Starts the Express backend with `nodemon` (`http://localhost:5000`) |
| `npm run server:start` | Starts the Express backend with `node` |
| `npm run client` | Starts the React development server |
| `npm run client:build` | Builds the production React bundle |
| `npm run client:test` | Runs the client Jest + React Testing Library suite |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
