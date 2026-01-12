import mongoose, { Schema, model } from "mongoose";
import type { IReview } from "./review.interface.js";

const reviewSchema = new Schema<IReview>({
  book: { type: Schema.Types.ObjectId, ref: "Book", required: true },
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
}, { timestamps: true });

// Ensure one review per user per book
reviewSchema.index({ book: 1, user: 1 }, { unique: true });

export const Review = model<IReview>("Review", reviewSchema);
