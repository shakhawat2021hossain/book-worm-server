import { StatusCodes } from "http-status-codes";
import catchAsync from "../../utils/catchAsync.js";
import { userService } from "./user.service.js";
import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse.js";
import { User } from "./user.model.js";


const getProfile = catchAsync(async (req: Request, res: Response) => {
    // console.log(req.user, "from profile")
    const result = await userService.getUserById(req.user?.userId as string);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "User profile fetched",
        data: result
    });
});

const updateProfile = catchAsync(async (req: Request, res: Response) => {
    const result = await userService.updateUser(req.user?.userId as string, req.body);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Profile updated",
        data: result
    });
});

const addBookToShelf = catchAsync(async (req: Request, res: Response) => {
    const { bookId, status } = req.body;
    const result = await userService.addBookToShelf(req.user?.userId as string, bookId, status);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Book added to shelf",
        data: result
    });
});

const updateReadingProgress = catchAsync(async (req: Request, res: Response) => {
    const { bookId, pagesRead, percentage } = req.body;
    const result = await userService.updateReadingProgress(req.user?.userId as string, bookId, pagesRead, percentage);
    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Reading progress updated",
        data: result
    });
});


// Fetch all users (Admin)
const getAllUsers = catchAsync(async (req, res) => {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Users fetched successfully",
        data: users
    });
});

// Change role (Admin)
const changeUserRole = catchAsync(async (req, res) => {
    const { userId, role } = req.body;
    const result = await userService.changeUserRole(userId, role);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User role updated successfully",
        data: result
    });
});

// Delete a user (Admin)
const deleteUser = catchAsync(async (req, res) => {
    const { userId } = req.params;
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new Error("User not found");
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "User deleted successfully",
        data: user
    });
});

export const userController = {
    getProfile,
    updateProfile,
    addBookToShelf,
    updateReadingProgress,
    getAllUsers,        // Admin
    changeUserRole,     // Admin
    deleteUser          // Admin
};
