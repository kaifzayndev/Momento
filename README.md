# Momento — Fine-Art Photography Exhibition & Curated Gallery Platform

A modern, full-stack **fine-art photography gallery and exhibition management** web application built with **React 19**, **Express.js**, **Node.js**, and **MongoDB Atlas**.

---

## Student & Course Details

| Field | Details |
| :--- | :--- |
| **Name** | KAIF RZA |
| **Student Code** | BWU/BCA/24/416 |
| **Roll No** | 24103460392 |
| **Reg No** | 24103003177 of 2024-2025 |
| **Course Name** | FULL STACK DEVELOPMENT-2 |
| **Course Code** | BCA57115 (PRACTICAL) |
| **Department** | BACHELOR OF COMPUTER APPLICATION (HONOURS) |
| **Teacher Name** | MRS. RIYANKA & PRITHA |

---

## Tech Stack

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-Testing-C21325?style=for-the-badge&logo=jest&logoColor=white)

- **Frontend (`client/`):** React `19`, React Router `v6`, HTML5, Pure CSS3 (Custom Properties, Grid, Flexbox, Glassmorphism), Jest & React Testing Library
- **Backend (`server/`):** Node.js, Express.js `4.x`, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `morgan`, `dotenv`
- **Database:** MongoDB Atlas (Cloud) with Mongoose ODM `9.x`

---

## Key Features

- **Unified Role-Based Login Portal (`/`):**
  - Interactive tabbed **User Login** and **Admin Login** (`admin@bwu.edu` / `admin123`) backed by JWT authentication and `bcryptjs`.
- **User Exhibition & Gallery (`/gallery`, `/collection`, `/photo/:id`):**
  - **Curated Masterworks:** 24 fine-art photographs across 10 categories (*Nature*, *Architecture*, *Travel*, *Animals*, *People*, *Street*, *Ocean*, *Astrophotography*, *Minimalism*, *Aerial*).
  - **Multi-Density Layout Switcher:** Switch between **Editorial** (3-column), **Compact** (4-column), and **Panoramic** (2-column) views.
  - **Live Search & Filtering:** Filter by category, search by title/photographer/location/description, and toggle **Favourites**.
  - **Direct Download & My Collection:** One-click high-resolution image export and personal **My Collection** page synced with MongoDB Atlas (`favorites` & `likedPhotos`).
  - **Photo Detail Page:** High-res exhibit view with metadata, like counter, and related works.
- **Admin Dashboard (`/admin`):**
  - **4 Real-Time Metric Cards:** *Total Gallery Photos*, *Our Users* (registered user list modal), *Photographers* (grouped photographer showcase modal), and *Total Likes*.
  - **Full CRUD Management:** Add, Edit, and Delete gallery photos persisted in MongoDB Atlas.
  - **Search, Filter, Sort & View Modes:** Real-time search, category filter, multi-column sorting, and `Auto | Table | Cards` responsive view switcher.

---

## Project Structure

```text
gallery-system/
├── client/                         # React 19 Frontend
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html
│   │   ├── logo192.png
│   │   ├── logo512.png
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── ImageCard.jsx
│   │   │   └── ScrollToTop.jsx
│   │   ├── data/
│   │   │   └── galleryData.js
│   │   ├── pages/
│   │   │   ├── AdminPage.jsx
│   │   │   ├── DetailPage.jsx
│   │   │   ├── GalleryPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   └── MyCollectionPage.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── downloadHelper.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── App.test.js
│   │   ├── index.css
│   │   ├── index.js
│   │   ├── main.jsx
│   │   └── setupTests.js
│   ├── package.json
│   └── package-lock.json
├── screenshots/                    # Login, User & Admin UI screenshots
├── server/                         # Express + Node.js + MongoDB Atlas Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── seed.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── photoController.js
│   │   ├── data/
│   │   │   └── seedPhotos.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── Photo.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── health.routes.js
│   │   │   └── photo.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── .gitignore
├── LICENSE
├── PROJECT_REPORT.md
└── README.md
```

---

## Setup & Run Commands

### 1. Configure Environment Variables
Create `server/.env` (see `server/.env.example`) and add your MongoDB Atlas connection string:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3001
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/momento?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
```

### 2. Install Dependencies (Client & Server)
```bash
cd server
npm install

cd ../client
npm install
cd ..
```

### 3. Run the Application
Run the backend and frontend in separate terminals:

```bash
# Terminal 1 — Start Express + MongoDB Atlas server (http://localhost:5000)
cd server
npm run server

# Terminal 2 — Start React client (http://localhost:3000)
cd client
npm run client
```

*(On first startup, the backend automatically seeds 24 curated photos and the default admin account `admin@bwu.edu` / `admin123` if the database is empty.)*

### 4. Testing & Build
```bash
# Run frontend Jest + React Testing Library suite
cd client
npm test -- --watchAll=false

# Build production React bundle
npm run build
```

### 5. Access URLs
- **Frontend (React):** `http://localhost:3000`
- **Backend API & Health Check:** `http://localhost:5000/api/health`

---

## API Endpoints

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

## Screenshots

### Starting Login & Role Portal
![Login & Role Portal](screenshots/01-login-portal.png)

---

### User Section

#### Exhibition Gallery
![User Exhibition Gallery](screenshots/02-user-gallery.png)

#### My Collection
![User My Collection](screenshots/03-my-collection.png)

#### Photo Detail View
![Photo Detail View](screenshots/04-photo-detail.png)

---

### Admin Section

#### Admin Dashboard
![Admin Dashboard](screenshots/05-admin-dashboard.png)

---

## License

This project is licensed under the [MIT License](LICENSE).
