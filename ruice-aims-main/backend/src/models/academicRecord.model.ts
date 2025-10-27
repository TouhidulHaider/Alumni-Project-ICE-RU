import mongoose from "mongoose";
import { Schema } from "mongoose";

const academicRecordSchema = new Schema(
  {
    lastAlumniBatch: {
      type: Number,
      required: [true, "Last Alumni batch is required"],
      min: [1, "Last alumni batch must be a valid Number"],
      max: new Date().getFullYear(),
    },
  },
  { timestamps: true }
);

export const AcademicRecord = mongoose.model("AcademicRecord", academicRecordSchema);
