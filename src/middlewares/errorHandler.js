function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    error: {
      message: err.message,
      ...(err.issues ? { details: err.issues } : {}),
    },
  });
}

export default errorHandler;