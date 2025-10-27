// controllers/event.controller.ts
import { Request, Response } from "express";

import Job from "../models/job.model.js";
import { success } from "zod/v4";

// CREATE
export const createJob = async (req: Request, res: Response) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json({ success: true, message: "Job created successfully", job });
  } catch (error) {
    res.status(500).json({ error: "Failed to create job." });
  }
};

// READ (All)
export const getAllJobs = async (_req: Request, res: Response) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch jobs." });
  }
};

// READ (One)
export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch job." });
  }
};

// UPDATE
export const updateJob = async (req: Request, res: Response) => {
  try {
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Job not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update job." });
  }
};

// DELETE
export const deleteJob = async (req: Request, res: Response) => {
  try {
    const deleted = await Job.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Job not found" });
    res.json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete job." });
  }
};
