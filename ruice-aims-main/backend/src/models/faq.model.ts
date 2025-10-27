import mongoose, { Schema } from "mongoose";
import { fa } from "zod/v4/locales";

import { IFaq } from "../types/faq.types.js";

const iconSchema = new Schema(
  {
    public_id: {
      type: String,
      required: [true, "Icon public_id is required"],
    },
    url: {
      type: String,
      required: [true, "Icon URL is required"],
    },
  },
  { _id: false }
);

const faqSchema = new Schema<IFaq>(
  {
    icon: {
      type: iconSchema,
      required: [true, "Icon is required"],
    },
    question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

faqSchema.index({ user: 1 });
faqSchema.index({ question: "text", answer: "text" });

const Faq = mongoose.model<IFaq>("Faq", faqSchema);
export default Faq;
