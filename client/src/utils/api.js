const API_BASE = process.env.REACT_APP_API_URL || "";

function getAuthHeaders() {
  const token = localStorage.getItem("ff-auth-token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
      ...(options.headers || {}),
    },
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }
  return payload;
}

export async function fetchPhotos() {
  const result = await apiRequest("/api/photos");
  return result.data;
}

export async function createPhotoApi(photoData) {
  const result = await apiRequest("/api/photos", {
    method: "POST",
    body: JSON.stringify(photoData),
  });
  return result.data;
}

export async function updatePhotoApi(id, photoData) {
  const result = await apiRequest(`/api/photos/${id}`, {
    method: "PUT",
    body: JSON.stringify(photoData),
  });
  return result.data;
}

export async function deletePhotoApi(id) {
  return apiRequest(`/api/photos/${id}`, {
    method: "DELETE",
  });
}

export async function toggleLikeApi(id, liked) {
  const result = await apiRequest(`/api/photos/${id}/like`, {
    method: "PATCH",
    body: JSON.stringify({ liked }),
  });
  return result.data;
}

export async function loginApi(identifier, password, role) {
  return apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password, role }),
  });
}

export async function fetchUsersApi() {
  const result = await apiRequest("/api/auth/users");
  return result.data;
}

export async function updatePreferencesApi(prefs) {
  return apiRequest("/api/auth/preferences", {
    method: "PATCH",
    body: JSON.stringify(prefs),
  });
}
