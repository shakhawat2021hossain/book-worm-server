import { StatusCodes } from "http-status-codes";
import catchAsync from "../../utils/catchAsync.js";
import type { Request, Response } from "express";
import { bookService } from "./book.service.js";
import { sendResponse } from "../../utils/sendResponse.js";

const createBook = catchAsync(async (req: Request, res: Response) => {
    const result = await bookService.createBook(req.body);

    sendResponse(res, {
        statusCode: StatusCodes.CREATED,
        success: true,
        message: "Book created successfully",
        data: result,
    });
});

const getAllBooks = catchAsync(async (req: Request, res: Response) => {
    const result = await bookService.getAllBooks(req.query);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Books retrieved successfully",
        meta: result.meta,
        data: result.data,
    });
});

const getSingleBook = catchAsync(async (req: Request, res: Response) => {
    const result = await bookService.getSingleBook(req.params.id as string);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Book retrieved successfully",
        data: result,
    });
});

const updateBook = catchAsync(async (req: Request, res: Response) => {
    const result = await bookService.updateBook(req.params.id as string, req.body);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Book updated successfully",
        data: result,
    });
});

const deleteBook = catchAsync(async (req: Request, res: Response) => {
    const result = await bookService.deleteBook(req.params.id as string);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Book deleted successfully",
        data: result,
    });
});

export const bookController = {
    createBook,
    getAllBooks,
    getSingleBook,
    updateBook,
    deleteBook,
};
