
## **Frontend (`client/`)**

### **1. `client/package.json`**

```json
{
  "name": "momento",
  "version": "0.1.0",
  "private": true,
  "proxy": "http://localhost:5000",
  "dependencies": {
    "@testing-library/dom": "^10.4.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^13.5.0",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-router-dom": "^6.30.6",
    "react-scripts": "5.0.1",
    "web-vitals": "^2.1.4"
  },
  "scripts": {
    "client": "react-scripts start",
    "dev": "react-scripts start",
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

### **2. `client/public/index.html`**

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">

<head>
  <meta charset="utf-8" />
  <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#000000" />
  <meta name="description"
    content="Momento Atelier — Curated Fine Art & Contemporary Photography Exhibition Archive." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
  <link rel="apple-touch-icon" href="%PUBLIC_URL%/logo192.png" />
  <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
  <title>Momento — Photo Gallery</title>
</head>

<body>
  <noscript>You need to enable JavaScript to run this app.</noscript>
  <div id="root"></div>
</body>

</html>
```

### **3. `client/src/App.jsx`**

```jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import galleryData from "./data/galleryData";
import { fetchPhotos, toggleLikeApi, updatePreferencesApi } from "./utils/api";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import GalleryPage from "./pages/GalleryPage";
import DetailPage from "./pages/DetailPage";
import AdminPage from "./pages/AdminPage";
import LoginPage from "./pages/LoginPage";
import MyCollectionPage from "./pages/MyCollectionPage";

function App() {
  // Photos state - stored in localStorage so Admin edits/additions persist
  const [photos, setPhotos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ff-photos-v2"));
      return Array.isArray(saved) && saved.length > 0 ? saved : galleryData;
    } catch {
      return galleryData;
    }
  });

  // Auth states
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("ff-admin-auth") === "true";
  });
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(() => {
    return localStorage.getItem("ff-user-auth") === "true";
  });
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem("ff-user-email") || "";
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ff-favs") || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // User liked photos state (for My Collection)
  const [likedPhotos, setLikedPhotos] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("ff-user-likes"));
      if (Array.isArray(saved)) return saved;
      return [1, 2, 4]; // Default sample liked photos across Nature, Architecture, Animals
    } catch {
      return [1, 2, 4];
    }
  });

  // Persist photos when modified
  useEffect(() => {
    localStorage.setItem("ff-photos-v2", JSON.stringify(photos));
  }, [photos]);

  // Load photos from MongoDB API when backend is available
  useEffect(() => {
    let active = true;
    fetchPhotos()
      .then((apiPhotos) => {
        if (active && Array.isArray(apiPhotos) && apiPhotos.length > 0) {
          setPhotos(apiPhotos);
        }
      })
      .catch(() => {
        // Fallback to localStorage / galleryData when API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Pure Dark Theme — locked exclusively to Dark Mode
  useEffect(() => {
    localStorage.setItem("ff-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  }, []);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem("ff-favs", JSON.stringify(favorites));
  }, [favorites]);

  // Persist liked photos
  useEffect(() => {
    localStorage.setItem("ff-user-likes", JSON.stringify(likedPhotos));
  }, [likedPhotos]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      if (localStorage.getItem("ff-auth-token")) {
        updatePreferencesApi({ favorites: next }).catch(() => {});
      }
      return next;
    });
  };

  const toggleLike = (id) => {
    setLikedPhotos((prev) => {
      const isLiked = prev.includes(id);
      const next = isLiked ? prev.filter((photoId) => photoId !== id) : [...prev, id];
      setPhotos((currentPhotos) =>
        currentPhotos.map((p) =>
          p.id === id ? { ...p, likes: Math.max(0, (p.likes || 0) + (isLiked ? -1 : 1)) } : p
        )
      );
      toggleLikeApi(id, !isLiked).catch(() => {});
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setShowFavoritesOnly(false);
  };

  const handleToggleShowFavorites = () => {
    setShowFavoritesOnly((prev) => !prev);
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setIsUserLoggedIn(false);
    setCurrentUser("");
    localStorage.removeItem("ff-admin-auth");
    localStorage.removeItem("ff-admin-email");
    localStorage.removeItem("ff-user-auth");
    localStorage.removeItem("ff-user-email");
    localStorage.removeItem("ff-auth-token");
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app theme-dark">
        <Header
          favoritesCount={favorites.length}
          showFavoritesOnly={showFavoritesOnly}
          onToggleShowFavorites={handleToggleShowFavorites}
          onResetFilters={handleResetFilters}
          isAdminLoggedIn={isAdminLoggedIn}
          isUserLoggedIn={isUserLoggedIn}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
        <Routes>
          <Route
            path="/"
            element={
              !isAdminLoggedIn && !isUserLoggedIn ? (
                <LoginPage
                  setIsAdminLoggedIn={setIsAdminLoggedIn}
                  setIsUserLoggedIn={setIsUserLoggedIn}
                  setCurrentUser={setCurrentUser}
                  onResetFilters={handleResetFilters}
                  defaultRole="user"
                />
              ) : isAdminLoggedIn ? (
                <Navigate to="/admin" replace />
              ) : (
                <Navigate to="/gallery" replace />
              )
            }
          />
          <Route
            path="/gallery"
            element={
              !isAdminLoggedIn && !isUserLoggedIn ? (
                <LoginPage
                  setIsAdminLoggedIn={setIsAdminLoggedIn}
                  setIsUserLoggedIn={setIsUserLoggedIn}
                  setCurrentUser={setCurrentUser}
                  onResetFilters={handleResetFilters}
                  defaultRole="user"
                />
              ) : (
                <GalleryPage
                  photos={photos}
                  setPhotos={setPhotos}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  likedPhotos={likedPhotos}
                  onToggleLike={toggleLike}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  activeCategory={activeCategory}
                  setActiveCategory={setActiveCategory}
                  showFavoritesOnly={showFavoritesOnly}
                  setShowFavoritesOnly={setShowFavoritesOnly}
                  isAdminLoggedIn={isAdminLoggedIn}
                />
              )
            }
          />
          <Route
            path="/collection"
            element={
              isAdminLoggedIn ? (
                <Navigate to="/admin" replace />
              ) : !isUserLoggedIn ? (
                <LoginPage
                  setIsAdminLoggedIn={setIsAdminLoggedIn}
                  setIsUserLoggedIn={setIsUserLoggedIn}
                  setCurrentUser={setCurrentUser}
                  onResetFilters={handleResetFilters}
                  defaultRole="user"
                />
              ) : (
                <MyCollectionPage
                  photos={photos}
                  likedPhotos={likedPhotos}
                  onToggleLike={toggleLike}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  currentUser={currentUser}
                />
              )
            }
          />
          <Route
            path="/photo/:id"
            element={
              !isAdminLoggedIn && !isUserLoggedIn ? (
                <LoginPage
                  setIsAdminLoggedIn={setIsAdminLoggedIn}
                  setIsUserLoggedIn={setIsUserLoggedIn}
                  setCurrentUser={setCurrentUser}
                  onResetFilters={handleResetFilters}
                  defaultRole="user"
                />
              ) : (
                <DetailPage
                  photos={photos}
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                  likedPhotos={likedPhotos}
                  onToggleLike={toggleLike}
                />
              )
            }
          />
          <Route
            path="/admin"
            element={
              <AdminPage
                photos={photos}
                setPhotos={setPhotos}
                favorites={favorites}
                isAdminLoggedIn={isAdminLoggedIn}
                setIsAdminLoggedIn={setIsAdminLoggedIn}
                setIsUserLoggedIn={setIsUserLoggedIn}
                setCurrentUser={setCurrentUser}
                onResetFilters={handleResetFilters}
              />
            }
          />
        </Routes>
        <Footer
          isAuthenticated={isAdminLoggedIn || isUserLoggedIn}
          onResetFilters={handleResetFilters}
        />
      </div>
    </Router>
  );
}

export default App;
```

### **4. `client/src/main.jsx`**

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
```

---

## **Backend (`server/`)**

### **1. `server/package.json`**

```json
{
  "name": "momento-server",
  "version": "1.0.0",
  "private": true,
  "main": "src/server.js",
  "scripts": {
    "server": "nodemon src/server.js",
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "node --test"
  },
  "dependencies": {
    "bcryptjs": "^3.0.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.7",
    "express": "^4.21.2",
    "helmet": "^8.0.0",
    "jsonwebtoken": "^9.0.3",
    "mongoose": "^9.13.3",
    "morgan": "^1.10.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.9"
  }
}
```

### **2. `server/src/server.js`**

```javascript
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const seedDatabase = require("./config/seed");

const port = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    const connected = await connectDB();
    if (connected) {
      await seedDatabase();
    }

    app.listen(port, () => {
      console.log(`Momento API listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start Momento API:", error.message);
    process.exit(1);
  }
}

startServer();
```

---

## **Screenshots**

### **1. Starting Login & Role Portal**
![Login & Role Portal](screenshots/01-login-portal.png)

### **2. User Exhibition Gallery**
![User Exhibition Gallery](screenshots/02-user-gallery.png)

### **3. User My Collection**
![User My Collection](screenshots/03-my-collection.png)

### **4. Photo Detail View**
![Photo Detail View](screenshots/04-photo-detail.png)

### **5. Admin Dashboard**
![Admin Dashboard](screenshots/05-admin-dashboard.png)