import { Schema, Document, model } from "mongoose";
import { Role, type IUser } from "./user.interface.js";



const UserSchema: Schema<IUser> = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    photo: { type: String },
    role: { type: String, enum: Object.values(Role), default: Role.USER },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },

},
    {
        timestamps: true,
        versionKey: false,
    }
);

export const User = model<IUser>("User", UserSchema);
