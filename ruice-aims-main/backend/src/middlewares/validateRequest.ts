import { NextFunction, Request, Response } from "express";
import { ZodType, ZodTypeAny } from "zod";

export const validateRequest =
  <T extends ZodTypeAny>(schema: ZodType<T>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const validationResult = schema.safeParse(req.body);
    if (!validationResult.success) {
      res.status(400).json({ errors: validationResult.error.errors });
      return;
    }
    next();
  };
