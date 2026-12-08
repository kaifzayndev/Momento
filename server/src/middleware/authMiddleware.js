const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "momento-dev-secret-change-me";

function protect(request, response, next) {
  const authHeader = request.headers.authorization || "";
  if (!authHeader.startsWith("Bearer ")) {
    return response.status(401).json({
      success: false,
      message: "Authorization token missing.",
    });
  }

  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    request.user = decoded;
    return next();
  } catch (error) {
    return response.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
}

function requireAdmin(request, response, next) {
  if (!request.user || request.user.role !== "admin") {
    return response.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }
  return next();
}

module.exports = { protect, requireAdmin, JWT_SECRET };
