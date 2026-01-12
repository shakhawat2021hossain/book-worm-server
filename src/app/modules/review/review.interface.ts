import type { Types } from "mongoose";

export enum ReviewStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"

}
export interface IReview {
    book: Types.ObjectId;       // bookId
    user: Types.ObjectId;       // userId
    rating: number;     // 1-5
    comment: string;
    status?: ReviewStatus
}
