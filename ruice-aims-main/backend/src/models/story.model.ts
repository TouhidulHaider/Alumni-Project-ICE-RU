import { Schema, model } from "mongoose";
import { IStory, StatusEnum } from "../types/story.types.js";

const storySchema = new Schema<IStory>(
  {
    story: { type: String, required: true, minlength: 10, trim: true },
    status: {
      type: String,
      enum: StatusEnum,
      default: StatusEnum.PENDING,
    },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

storySchema.index({ status: 1 });

const Story = model<IStory>("Story", storySchema);

export default Story;
