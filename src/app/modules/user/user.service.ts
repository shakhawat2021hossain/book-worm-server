import type { IUserBookShelf } from "../shelf/shelf.interface.js";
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
    pagesRead: number,
    percentage: number
) => {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const shelf = user.shelves?.find(s => s.book.toString() === bookId);
    if (!shelf) throw new Error("Book not in user's shelf");

    shelf.progress = { pagesRead, percentage, lastUpdated: new Date() };
    await user.save();
    return user;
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
