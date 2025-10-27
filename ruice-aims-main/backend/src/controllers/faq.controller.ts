import { NextFunction, Request, Response } from "express";

import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import Faq from "../models/faq.model.js";
import { ApiError } from "../utils/apiError.js";
import ApiFeatures from "../utils/apiFeatures.js";
import { createFaqSchema, updateFaqSchema } from "../validators/faq.schemas.js";

export const createFaq = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const parsed = createFaqSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0].message));
    }

    const faq = await Faq.create({
      ...parsed.data,
      user: req.user?._id,
    });
    res.status(201).json({ success: true, faq });
  }
);

export const getAllFaqs = asyncErrorHandler(async (req: Request, res: Response) => {
  const resultsPerPage = 10;
  const totalFaqs = await Faq.countDocuments();

  const apiFeatures = new ApiFeatures(Faq.find().sort({ createdAt: -1 }), req.query)
    .search()
    .filter()
    .pagination(resultsPerPage);

  const faqs = await apiFeatures.query;
  res.status(200).json({ success: true, totalFaqs, faqs });
});

export const getFaqById = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const faq = await Faq.findById(req.params.id);
    if (!faq) return next(new ApiError(404, "FAQ not found"));

    res.status(200).json({ success: true, faq });
  }
);

export const updateFaq = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const parsed = updateFaqSchema.safeParse(req.body);
    if (!parsed.success) {
      return next(new ApiError(400, parsed.error.errors[0].message));
    }

    const faq = await Faq.findByIdAndUpdate(req.params.id, parsed.data, {
      new: true,
      runValidators: true,
    });

    if (!faq) return next(new ApiError(404, "FAQ not found"));
    res.status(200).json({ success: true, faq });
  }
);

export const deleteFaq = asyncErrorHandler(
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const faq = await Faq.findByIdAndDelete(req.params.id);
    if (!faq) return next(new ApiError(404, "FAQ not found"));

    res.status(200).json({ success: true, message: "FAQ deleted successfully" });
  }
);
