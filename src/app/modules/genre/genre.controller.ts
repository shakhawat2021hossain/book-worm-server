import { type Request, type Response } from "express";
import { StatusCodes } from "http-status-codes";
import catchAsync from "../../utils/catchAsync.js";
import { sendResponse } from "../../utils/sendResponse.js";
import { genreServices } from "./genre.service.js";

const createGenre = catchAsync(async (req: Request, res: Response) => {
    const result = await genreServices.createGenre(req.body);

    sendResponse(res, {
        statusCode: StatusCodes.CREATED,
        success: true,
        message: "Genre created successfully!",
        data: result,
    });
});

const getAllGenres = catchAsync(async (_req: Request, res: Response) => {
    const result = await genreServices.getAllGenres();

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Genres retrieved successfully!",
        data: result,
    });
});

const getSingleGenre = catchAsync(async (req: Request, res: Response) => {
    const result = await genreServices.getSingleGenre(req.params.id as string);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Genre retrieved successfully!",
        data: result,
    });
});

const updateGenre = catchAsync(async (req: Request, res: Response) => {
    const result = await genreServices.updateGenre(
        req.params.id as string,
        req.body
    );

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Genre updated successfully!",
        data: result,
    });
});

const deleteGenre = catchAsync(async (req: Request, res: Response) => {
    const result = await genreServices.deleteGenre(req.params.id as string);

    sendResponse(res, {
        statusCode: StatusCodes.OK,
        success: true,
        message: "Genre deleted successfully!",
        data: result,
    });
});

export const genreControllers = {
    createGenre,
    getAllGenres,
    getSingleGenre,
    updateGenre,
    deleteGenre,
};
