import { Schema, model } from "mongoose";

const eventSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true },
    longDescription: { type: String, required: true },
    eventStartDate: { type: Date, required: true, index: true },
    eventEndDate: { type: Date, required: true, index: true },
    featureImage: { type: String },
    applyLink: { type: String },
  },
  { timestamps: true }
);

const Event = model("Event", eventSchema);
export default Event;
