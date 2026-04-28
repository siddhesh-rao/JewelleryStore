import mongoose from "mongoose";

export const notFound = (req, _res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  let message = error.message || "Internal server error";
  let details = error.details || null;

  if (error instanceof mongoose.Error.CastError) {
    message = "Invalid resource identifier";
  }

  if (error instanceof mongoose.Error.ValidationError) {
    message = "Database validation failed";
    details = Object.values(error.errors).map((item) => item.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
    details,
    stack: process.env.NODE_ENV === "production" ? undefined : error.stack,
  });
};

