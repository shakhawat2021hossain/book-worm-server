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
    isActive?: boolean;
    isBlocked?: boolean;
    isDeleted?: boolean;

}
