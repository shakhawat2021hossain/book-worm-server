import mongoose from "mongoose";
import { Review } from "./review.model.js";
import { ReviewStatus } from "./review.interface.js";
import type { IReview } from "./review.interface.js";

// Create a review
const createReview = async (data: Partial<IReview>) => {
    const review = await Review.create(data);
    return review;
}

// Get approved reviews for a book
const getBookReviews = async (bookId: string) => {
    const objectId = new mongoose.Types.ObjectId(bookId);
    const reviews = await Review.find({ book: objectId, status: ReviewStatus.approved })
        .populate("user", "name photo");
    return reviews;
}

// Get pending reviews (admin)
const getPendingReviews = async () => {
    const reviews = await Review.find({ status: ReviewStatus.pending })
        .populate("user", "name photo")
        .populate("book", "title author");
    return reviews;
}

// Update review status (approve/reject)
const updateReviewStatus = async (id: string, status: ReviewStatus) => {
    const review = await Review.findByIdAndUpdate(id, { status }, { new: true });
    return review;
}

// Delete review
const deleteReview = async (id: string) => {
    await Review.findByIdAndDelete(id);
}

export const reviewService = {
    createReview,
    getBookReviews,
    getPendingReviews,
    updateReviewStatus,
    deleteReview
};
