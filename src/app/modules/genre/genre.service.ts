import type { IGenre } from "./genre.interface.js";
import { Genre } from "./genre.model.js";

const createGenre = async (payload: IGenre) => {
    return await Genre.create(payload);
};

const getAllGenres = async () => {
    return await Genre.find().sort({ createdAt: -1 });
};

const getSingleGenre = async (id: string) => {
    return await Genre.findById(id);
};

const updateGenre = async (id: string, payload: Partial<IGenre>) => {
    return await Genre.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
};

const deleteGenre = async (id: string) => {
    return await Genre.findByIdAndDelete(id);
};

export const genreServices = {
    createGenre,
    getAllGenres,
    getSingleGenre,
    updateGenre,
    deleteGenre,
};
