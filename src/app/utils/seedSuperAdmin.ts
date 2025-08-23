/* eslint-disable no-console */
import { envVars } from "../config/env";
import { IAuthProvider, IUser, Role } from "../modules/user/user.interface";
import User from "../modules/user/user.model";
import { hashedPassword } from "./bcryptPassword";


export const seedSuperAdmin = async () => {
    const isSuperAdminExist = await User.findOne({ email: envVars.SUPER_ADMIN_EMAIL });

    if (isSuperAdminExist) {
        console.log('Super admin is exist!');
        return;
    }

    const password = await hashedPassword(envVars.SUPER_ADMIN_PASSWORD);

    const authProvider: IAuthProvider = {
        provider: "credentials",
        providerId: envVars.SUPER_ADMIN_EMAIL
    }

    const adminPayload: IUser = {
        name: "Super Admin",
        role: Role.SUPER_ADMIN,
        email: envVars.SUPER_ADMIN_EMAIL,
        password: password,
        auths: [authProvider]
    }

    const createSuperAdmin = await User.create(adminPayload);
    console.log(createSuperAdmin);

}