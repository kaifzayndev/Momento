import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../utils/api";

function LoginPage({
  setIsAdminLoggedIn,
  setIsUserLoggedIn,
  setCurrentUser,
  onResetFilters,
}) {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [userIdentifier, setUserIdentifier] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [showUserPassword, setShowUserPassword] = useState(false);
  const [userError, setUserError] = useState("");
  const [adminIdentifier, setAdminIdentifier] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminError, setAdminError] = useState("");

  const handleRoleChange = (newRole) => {
    setRole(newRole);
  };

  const handleSubmit = async (e, role) => {
    e.preventDefault();
    const isAdmin = role === "admin";
    const identifier = isAdmin ? adminIdentifier : userIdentifier;
    const password = isAdmin ? adminPassword : userPassword;
    const setError = isAdmin ? setAdminError : setUserError;

    setError("");

    if (!identifier.trim() || !password) {
      setError("Please fill in both fields to proceed.");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters long.");
      return;
    }

    try {
      const authResult = await loginApi(identifier.trim(), password, isAdmin ? "admin" : "user");
      if (authResult && authResult.token) {
        localStorage.setItem("ff-auth-token", authResult.token);
      }
      if (authResult?.user?.favorites) {
        localStorage.setItem("ff-favs", JSON.stringify(authResult.user.favorites));
      }
      if (authResult?.user?.likedPhotos) {
        localStorage.setItem("ff-user-likes", JSON.stringify(authResult.user.likedPhotos));
      }
    } catch (apiError) {
      // If server explicitly rejected credentials (401/400), show error and stop
      if (apiError.message && !apiError.message.toLowerCase().includes("fetch")) {
        setError(apiError.message);
        return;
      }
      // Otherwise API is offline/unreachable; continue with local fallback
    }

    if (isAdmin) {
      // Admin authentication
      const isAdminUser =
        identifier.trim().toLowerCase() === "admin@bwu.edu" ||
        identifier.trim().toLowerCase() === "admin";

      if (!isAdminUser || password !== "admin123") {
        setError("Invalid admin credentials. Use admin@bwu.edu / admin123");
        return;
      }

      setIsAdminLoggedIn(true);
      localStorage.setItem("ff-admin-auth", "true");
      localStorage.setItem("ff-admin-email", identifier.trim());
      if (onResetFilters) {
        onResetFilters();
      }
      navigate("/admin");
    } else {
      // User authentication
      setIsUserLoggedIn(true);
      const userEmail = identifier.trim();
      const userDisplay = userEmail.includes("@")
        ? userEmail.split("@")[0]
        : userEmail;
      setCurrentUser(userDisplay);
      localStorage.setItem("ff-user-auth", "true");
      localStorage.setItem("ff-user-email", userEmail);

      // Track registered user for admin visibility & future database synchronization
      try {
        const storedUsers = JSON.parse(localStorage.getItem("ff-registered-users") || "[]");
        const existingIdx = storedUsers.findIndex(
          (u) => (typeof u === "string" ? u : u.email).toLowerCase() === userEmail.toLowerCase()
        );
        const userEntry = {
          email: userEmail,
          role: "User",
          lastLogin: "Just now",
          status: "Active",
        };
        let updatedUsers;
        if (existingIdx >= 0) {
          updatedUsers = [...storedUsers];
          updatedUsers[existingIdx] = { ...updatedUsers[existingIdx], ...userEntry };
        } else {
          updatedUsers = [userEntry, ...storedUsers];
        }
        localStorage.setItem("ff-registered-users", JSON.stringify(updatedUsers));
      } catch (e) {
        console.error("Error saving registered user:", e);
      }

      if (onResetFilters) {
        onResetFilters();
      }
      navigate("/gallery");
    }
  };

  return (
    <main className="main admin-login-container">
      <div className="login-card login-card-interactive">
        <div className="login-header">
          <div className="admin-badge-icon">📸</div>
          <h2>Momento Login</h2>
          <p className="login-subtitle">Choose an account type</p>
        </div>

        <div className="login-type-switch" role="tablist" aria-label="Account Type">
          <button
            type="button"
            role="tab"
            aria-selected={role === "user"}
            className={`login-type-btn ${role === "user" ? "active" : ""}`}
            onClick={() => handleRoleChange("user")}
          >
            <span className="tab-icon">👤</span>
            <span>User Login</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === "admin"}
            className={`login-type-btn ${role === "admin" ? "active" : ""}`}
            onClick={() => handleRoleChange("admin")}
          >
            <span className="tab-icon">🛡️</span>
            <span>Admin Login</span>
          </button>
        </div>

        <div className="login-panel active-login-panel" key={role}>
          {role === "user" ? (
            <>
              <div className="login-role-banner user-banner">
                <strong>User Access:</strong> Explore galleries, filter categories, view details, and save favourites.
              </div>
              {userError && <div className="alert alert-error"><span>⚠️ {userError}</span></div>}
              <form onSubmit={(event) => handleSubmit(event, "user")} className="login-form">
                <div className="form-group">
                  <label htmlFor="user-login-identifier">Username / Email</label>
                  <div className="input-with-icon">
                    <span className="input-icon">✉</span>
                    <input id="user-login-identifier" type="text" placeholder="user@bwu.edu or username" value={userIdentifier} onChange={(event) => setUserIdentifier(event.target.value)} className="form-input" required autoFocus />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="user-login-password">Password</label>
                  <div className="input-with-icon">
                    <span className="input-icon">🔑</span>
                    <input id="user-login-password" type={showUserPassword ? "text" : "password"} placeholder="••••••••" value={userPassword} onChange={(event) => setUserPassword(event.target.value)} className="form-input" required />
                    <button type="button" className="toggle-password-btn" onClick={() => setShowUserPassword((visible) => !visible)} aria-label={showUserPassword ? "Hide user password" : "Show user password"}>{showUserPassword ? "🙈" : "👁"}</button>
                  </div>
                </div>
                <button type="submit" className="pill pill-active submit-login-btn">Enter as User →</button>
              </form>
              <div className="demo-credentials">
                <p>💡 <strong>Demo User Credentials:</strong></p>
                <code>Email / Username: user@bwu.edu</code>
                <code>Password: user123</code>
              </div>
            </>
          ) : (
            <>
              <div className="login-role-banner admin-banner">
                <strong>Admin Access:</strong> Upload, edit, and delete photography entries.
              </div>
              {adminError && <div className="alert alert-error"><span>⚠️ {adminError}</span></div>}
              <form onSubmit={(event) => handleSubmit(event, "admin")} className="login-form">
                <div className="form-group">
                  <label htmlFor="admin-login-identifier">Admin Username / Email</label>
                  <div className="input-with-icon">
                    <span className="input-icon">🛡️</span>
                    <input id="admin-login-identifier" type="text" placeholder="admin@bwu.edu or admin" value={adminIdentifier} onChange={(event) => setAdminIdentifier(event.target.value)} className="form-input" required autoFocus />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="admin-login-password">Admin Password</label>
                  <div className="input-with-icon">
                    <span className="input-icon">🔑</span>
                    <input id="admin-login-password" type={showAdminPassword ? "text" : "password"} placeholder="••••••••" value={adminPassword} onChange={(event) => setAdminPassword(event.target.value)} className="form-input" required />
                    <button type="button" className="toggle-password-btn" onClick={() => setShowAdminPassword((visible) => !visible)} aria-label={showAdminPassword ? "Hide admin password" : "Show admin password"}>{showAdminPassword ? "🙈" : "👁"}</button>
                  </div>
                </div>
                <button type="submit" className="pill pill-active submit-login-btn">Enter as Administrator →</button>
              </form>
              <div className="demo-credentials">
                <p>💡 <strong>Demo Admin Credentials:</strong></p>
                <code>Email: admin@bwu.edu (or admin)</code>
                <code>Password: admin123</code>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default LoginPage;

