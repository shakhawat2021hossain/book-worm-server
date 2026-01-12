import type { IUserBookShelf } from "../shelf/shelf.interface.js";

export enum Role {
    USER = "USER",
    ADMIN = "ADMIN"
}
export interface IUser {
    name: string;
    email: string;
    password: string;
    photo?: string;
    role?: Role;

    shelves?: IUserBookShelf[]; 
    readingGoal?: number; 


    isActive?: boolean;
    isBlocked?: boolean;
    isDeleted?: boolean;

}
