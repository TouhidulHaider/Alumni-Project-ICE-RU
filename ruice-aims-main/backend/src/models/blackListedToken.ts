import { model, Schema } from "mongoose";

const blackListedTokenSchema = new Schema({
  token: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true },
});

blackListedTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const BlacklistedToken = model("BlackListedToken", blackListedTokenSchema);
