import { Document, Types } from "mongoose";

export enum StatusEnum {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}

export interface IStory extends Document {
  user: Types.ObjectId;
  story: string;
  avatar: {
    public_id: string;
    url: string;
  };
  status: StatusEnum;
}
