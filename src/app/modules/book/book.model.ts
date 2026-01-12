import { Schema, model, Types } from "mongoose";
import type { IBook } from "./book.interface.js";



const BookSchema: Schema<IBook> = new Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    description: { type: String, required: true },
    genre: { type: Schema.Types.ObjectId, ref: "Genre", required: true },
    coverImage: { type: String },
    totalPages: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    totalShelved: { type: Number, default: 0 },
    language: { type: String },
    publishedYear: { type: String },
    isbn: { type: String },

}, {
    timestamps: true,
    versionKey: false
});

export const Book = model<IBook>("Book", BookSchema);
