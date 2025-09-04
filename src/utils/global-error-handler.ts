import { Request, Response, NextFunction } from "express";

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  if (err.statusCode) {
    // Custom errors with statusCode
    return res.status(err.statusCode).json({ message: err.message });
  }

  // Default to 500 for unexpected errors
  return res.status(500).json({ message: "Internal server error" });
};
