import bcrypt from "bcrypt"
import { User } from "../modules/user/user.model.js";
import { envVars } from "../config/env.js";
import { Role, type IUser } from "../modules/user/user.interface.js";

export const adminSeed = async () => {
    try {
        const isExist = await User.findOne({ email: envVars.ADMIN_EMAIL })

        if (isExist) {
            console.log("Admin already exist!");
            return

        }


        const hashedPass = await bcrypt.hash(envVars.ADMIN_PASS, 10)
        const admin: IUser = {
            email: envVars.ADMIN_EMAIL,
            name: "Admin",
            password: hashedPass,
            role: Role.ADMIN
        }

        const result = await User.create(admin)
        console.log("Admin Created Successfuly!");
        console.log(result);

    }
    catch (error) {
        console.log(error);
    }

} 