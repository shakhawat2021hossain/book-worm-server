import mongoose, { Schema, Document, model } from "mongoose";
import type { IGenre } from "./genre.interface.js";



const GenreSchema: Schema<IGenre> = new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
},
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Genre = model<IGenre>("Genre", GenreSchema);
