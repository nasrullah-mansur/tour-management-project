import { default as httpStatus, default as httpStatusCode } from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import AppError from "../../errorHelpers/AppError";
import { hashedPassword } from "../../utils/bcryptPassword";
import { IAuthProvider, IUser, Role } from "./user.interface";
import User from "./user.model";

const createUser = async (payload: Partial<IUser>) => {
    const { email, password, ...rest } = payload;

    const isUserExist = await User.findOne({ email })

    if (isUserExist) {
        throw new AppError(httpStatusCode.BAD_REQUEST, "User Already Exist")
    }

    if (isUserExist) return;

    const authProvider: IAuthProvider = {
        provider: "credentials",
        providerId: email as string
    }

    const user = await User.create({
        email,
        password: await hashedPassword(password as string),
        auths: [authProvider],
        ...rest
    })

    return user;
}

const getAllUsers = async () => {
    const users = await User.find({});
    const totalUsers = await User.countDocuments();

    return {
        data: users,
        meta: {
            total: totalUsers
        }
    };
}

const updateUser = async (userId: string, payload: Partial<IUser>, decodedToken: JwtPayload) => {
    /**
     * email - can not update;
     * only admin and super admin can change role and isDelete
     * no one can make role at super admin except super admin
     */

    const ifUserExist = await User.findById(userId);

    if (payload.email) {
        throw new AppError(httpStatus.FORBIDDEN, "You can not change email");
    }


    if (!ifUserExist) {
        throw new AppError(httpStatus.NOT_FOUND, "User not found");
    }

    if (payload.role) {
        if (decodedToken.role === Role.USER || decodedToken.role === Role.GUIDE) {
            throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
        }

        if (payload.role === Role.SUPER_ADMIN && decodedToken.role === Role.ADMIN) {
            throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
        }
    }

    if (payload.isActive || payload.isDeleted || payload.isVerified) {
        if (decodedToken.role === Role.USER || Role.GUIDE) {
            throw new AppError(httpStatus.FORBIDDEN, "You are not authorized");
        }
    }

    if (payload.password) {
        payload.password = await hashedPassword(payload.password);
    }



    const newUpdatedUser = await User.findByIdAndUpdate(userId, payload, { new: true });

    return newUpdatedUser;

}

export const UserServices = {
    createUser,
    getAllUsers,
    updateUser
}