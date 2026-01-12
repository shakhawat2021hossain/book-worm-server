import type { Types } from "mongoose";

export interface IReview {
  book: Types.ObjectId; 
  user: Types.ObjectId; 
  rating: number; 
  comment: string;
}
