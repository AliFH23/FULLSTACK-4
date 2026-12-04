export const errorHandler = (err, req, res, next) => {
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ message: "token expired" });
  }
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ message: "invalid token" });
  }
  if (err.code === "23505") {
    return res.status(409).json({ message: "already exists" });
  }

  const statusCode = err.statusCode || 500;
  if (statusCode === 500) console.log(err);

  res.status(statusCode).json({
    message: statusCode === 500 ? "internal server error" : err.message,
  });
};