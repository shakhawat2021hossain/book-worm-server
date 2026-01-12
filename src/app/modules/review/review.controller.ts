import { StatusCodes } from "http-status-codes";
import type { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync.js";
import { sendResponse } from "../../utils/sendResponse.js";
import { ReviewStatus } from "./review.interface.js";
import { reviewService } from "./review.service.js";

// Create a review
const createReview = catchAsync(async (req: Request, res: Response) => {
    const review = await reviewService.createReview({
        ...req.body,
        user: req.user?.userId as string, // from auth middleware
    });
    sendResponse(res, {
        statusCode: StatusCodes.CREATED,
        success: true,
        message: "Review submitted successfully (pending approval)",
        data: review,
    });
});

// Get approved reviews for a book
const getBookReviews = catchAsync(async (req: Request, res: Response) => {
    const { bookId } = req.params;
    const reviews = await reviewService.getBookReviews(bookId as string);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Book reviews fetched successfully",
        data: reviews,
    });
});

// Admin: Get pending reviews
const getPendingReviews = catchAsync(async (req: Request, res: Response) => {
    const reviews = await reviewService.getPendingReviews();
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Pending reviews fetched successfully",
        data: reviews,
    });
});

// Admin: Approve or reject a review
const updateReviewStatus = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { status } = req.body; 
    const review = await reviewService.updateReviewStatus(id as string, status);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: `Review ${status} successfully`,
        data: review,
    });
});

// Delete review (user or admin)
const deleteReview = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    await reviewService.deleteReview(id as string);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Review deleted successfully",
        data: null,
    });
});

export const reviewControllers = {
    createReview,
    getBookReviews,
    getPendingReviews,
    updateReviewStatus,
    deleteReview
};
