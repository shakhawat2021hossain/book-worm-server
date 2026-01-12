import { Types } from "mongoose";
import type { IBook } from "./book.interface.js";
import { Book } from "./book.model.js";

const createBook = async (payload: IBook) => {
    return await Book.create(payload);
};

const getAllBooks = async (query: any) => {
    const {
        search,
        genre,
        page = 1,
        limit = 10,
        sortBy = "createdAt",
        sortOrder = "desc",
    } = query;

    const filter: any = {};

    // text search
    if (search) {
        filter.$text = { $search: search };
    }

    //  genre filter
    if (genre) {
        filter.genre = new Types.ObjectId(genre);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const books = await Book.find(filter)
        .populate("genre")
        .sort({ [sortBy]: sortOrder === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(Number(limit));

    const total = await Book.countDocuments(filter);

    return {
        meta: {
            page: Number(page),
            limit: Number(limit),
            total,
        },
        data: books,
    };
};

const getSingleBook = async (id: string) => {
    return await Book.findById(id).populate("genre");
};

const updateBook = async (id: string, payload: Partial<IBook>) => {
    return await Book.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
};

const deleteBook = async (id: string) => {
    return await Book.findByIdAndDelete(id);
};

export const bookService = {
    createBook,
    getAllBooks,
    getSingleBook,
    updateBook,
    deleteBook,
};
