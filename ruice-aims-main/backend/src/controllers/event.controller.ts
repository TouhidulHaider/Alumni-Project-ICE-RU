import { Request, Response } from "express";
import Event from "../models/event.model.js";
import ApiFeatures from "../utils/apiFeatures.js";
import { asyncErrorHandler } from "../middlewares/asyncErrorHandler.js";
import { createEventSchema, updateEventSchema } from "../validators/event.schema.js";

// CREATE
export const createEvent = asyncErrorHandler(async (req: Request, res: Response) => {
  const validatedData = createEventSchema.parse(req.body);
  const event = await Event.create(validatedData);
  res.status(201).json({ success: true, message: "Event created", event });
});

// GET ALL
export const getAllEvents = asyncErrorHandler(async (req: Request, res: Response) => {
  const apiFeature = new ApiFeatures(Event.find(), req.query);
  apiFeature.search(["title", "location"]).filter().sort().pagination(10);
  const events = await apiFeature.query;
  res.status(200).json({ success: true, count: events.length, events });
});

// GET BY ID
export const getEventById = asyncErrorHandler(async (req: Request, res: Response) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ success: false, error: "Event not found" });
  res.status(200).json({ success: true, event });
});

// UPDATE
export const updateEvent = asyncErrorHandler(async (req: Request, res: Response) => {
  const validatedData = updateEventSchema.parse(req.body);
  const updated = await Event.findByIdAndUpdate(req.params.id, validatedData, { new: true });
  if (!updated) return res.status(404).json({ success: false, error: "Event not found" });
  res.status(200).json({ success: true, message: "Event updated", event: updated });
});

// DELETE
export const deleteEvent = asyncErrorHandler(async (req: Request, res: Response) => {
  const deleted = await Event.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ success: false, error: "Event not found" });
  res.status(200).json({ success: true, message: "Event deleted" });
});

// UPCOMING EVENTS
export const getUpcomingEvents = asyncErrorHandler(async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 10;
  const apiFeature = new ApiFeatures(Event.find(), {
    ...req.query,
    "eventStartDate[gte]": new Date().toISOString(),
    sort: "eventStartDate",
  });

  apiFeature.filter().sort().pagination(limit);
  const events = await apiFeature.query;
  res.status(200).json({ success: true, count: events.length, events });
});

// PAST EVENTS
export const getPastEvents = asyncErrorHandler(async (req: Request, res: Response) => {
  const limit = Number(req.query.limit) || 10;
  const apiFeature = new ApiFeatures(Event.find(), {
    ...req.query,
    "eventEndDate[lt]": new Date().toISOString(),
    sort: "-eventEndDate",
  });

  apiFeature.filter().sort().pagination(limit);
  const events = await apiFeature.query;
  res.status(200).json({ success: true, count: events.length, events });
});
