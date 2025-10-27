import { Request, Response } from "express";

import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import { AcademicRecord } from "../models/academicRecord.model.js";
import { ApiError } from "../utils/apiError.js";

// Create
export const createAcademicRecord = asyncErrorHandler(async (req: Request, res: Response) => {
  const { lastAlumniBatch } = req.body;

  const existing = await AcademicRecord.findOne();
  if (existing) throw new ApiError(400, "Record already exists. Please update instead.");

  const record = await AcademicRecord.create({ lastAlumniBatch });
  res.status(201).json({ message: "Academic record created", record });
});

// Read (get the only record)
export const getAcademicRecord = asyncErrorHandler(async (req: Request, res: Response) => {
  const record = await AcademicRecord.findOne();
  if (!record) throw new ApiError(404, "Record not found");
  res.status(200).json({ record });
});

// Update
export const updateAcademicRecord = asyncErrorHandler(async (req: Request, res: Response) => {
  const { lastAlumniBatch } = req.body;
  const record = await AcademicRecord.findOne();

  if (!record) throw new ApiError(404, "Record not found");

  record.lastAlumniBatch = lastAlumniBatch;
  await record.save();

  res.status(200).json({ message: "Academic record updated", record });
});

// Delete
export const deleteAcademicRecord = asyncErrorHandler(async (req: Request, res: Response) => {
  const record = await AcademicRecord.findOne();
  if (!record) throw new ApiError(404, "Record not found");

  await record.deleteOne();

  res.status(200).json({ message: "Academic record deleted" });
});
