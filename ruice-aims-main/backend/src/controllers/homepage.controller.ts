import { Request, Response } from "express";
import Faq from "../models/faq.model.js";
import Story from "../models/story.model.js";
import Event from "../models/event.model.js";
import { StatusEnum } from "../types/story.types.js";

export const getHomepageData = async (req: Request, res: Response) => {
  try {
    const [events, faqs, stories] = await Promise.all([
      Event.find({ eventStartDate: { $gte: new Date() } })
        .sort({ date: 1 })
        .limit(3),

      Faq.find().sort({ order: 1 }).limit(7),

      Story.find({ status: StatusEnum.APPROVED }).sort({ createdAt: -1 }).populate("user"),
    ]);

    res.status(200).json({ events, faqs, stories });
  } catch (err) {
    console.error("Failed to fetch homepage data:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
