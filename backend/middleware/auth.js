function auth(req, res, next) {
  const apiKey = req.headers.authorization;

  if (apiKey !== "123456") {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  next();
}

module.exports = auth;