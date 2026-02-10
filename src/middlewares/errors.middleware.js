const EMAIL = "vansh3947.beai23@chitkara.edu.in";

module.exports = (err, req, res, next) => {
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    is_success: false,
    official_email: EMAIL,
    error: err.message || "Internal Server Error"
  });
};
