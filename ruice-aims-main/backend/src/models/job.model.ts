import { model, Schema } from "mongoose";

const jobSchema = new Schema(
  {
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, required: true },
    applicationDeadline: { type: Date, required: true },
    shortDescription: { type: String, required: true },
    longDescription: { type: String, required: true },
    featureImage: { type: String },
    applyLink: { type: String, required: true },
  },
  { timestamps: true }
);

const Job = model("Job", jobSchema);
export default Job;
