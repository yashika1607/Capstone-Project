const jwt = require("jsonwebtoken");

function authUserCommon(req, res, next) {
  const { token } = req.cookies || {};

  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized", success: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (error) {
    console.error("Error in authUserCommon middleware:", error);
    return res
      .status(401)
      .json({ message: "Invalid token", success: false });
  }
}

module.exports = authUserCommon;

