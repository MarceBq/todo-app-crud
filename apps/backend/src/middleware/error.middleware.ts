import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const message = error.message || "Internal server error";
  const status = (error as any).status ?? 500;

  res.status(status).json({ message });
};
