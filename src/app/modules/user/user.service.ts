import { Book } from "../book/book.model.js";
import { ReadingStatus, type IUserBookShelf } from "../shelf/shelf.interface.js";
import type { IUser, Role } from "./user.interface.js";
import { User } from "./user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"



const getUserById = async (id: string) => {
    return await User.findById(id).populate("shelves.book");
};

const updateUser = async (id: string, payload: Partial<IUser>) => {
    return await User.findByIdAndUpdate(id, payload, { new: true });
};

const addBookToShelf = async (
    userId: string,
    bookId: string,
    status: IUserBookShelf["status"]
) => {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const existing = user.shelves?.find(s => s.book.toString() === bookId);
    if (existing) {
        existing.status = status;
        if (status === "READ") existing.finishedAt = new Date();
    } else {
        user.shelves?.push({ book: bookId, status });
    }

    await user.save();
    return user;
};



const updateReadingProgress = async (
    userId: string,
    bookId: string,
    pagesReadNow: number // number of pages just read
) => {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const shelf = user.shelves?.find(s => s.book.toString() === bookId);
    if (!shelf) throw new Error("Book not in user's shelf");

    const book = await Book.findById(bookId);
    if (!book) throw new Error("Book not found");

    const totalPagesRead = (shelf.progress?.pagesRead || 0) + pagesReadNow;

    const percentage = Math.min(
        Math.round((totalPagesRead / book.totalPages) * 100),
        100
    );

    shelf.progress = {
        pagesRead: totalPagesRead,
        percentage,
        lastUpdated: new Date()
    };

    if (percentage === 100) {
        shelf.status = ReadingStatus.READ;
        shelf.finishedAt = new Date();
    }

    await user.save();

    return shelf; 
};




// Change role (Admin)
const changeUserRole = async (userId: string, role: Role) => {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");
    user.role = role;
    await user.save();
    return user;
};

// Delete user (Admin)
const deleteUser = async (userId: string) => {
    const user = await User.findByIdAndDelete(userId);
    if (!user) throw new Error("User not found");
    return user;
};


export const userService = {
    getUserById,
    updateUser,
    addBookToShelf,
    updateReadingProgress,
    changeUserRole,
    deleteUser
};
