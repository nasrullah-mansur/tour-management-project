import { envVars } from "../../config/env";
import AppError from "../../errorHelpers/AppError";
import { isPasswordMatch } from "../../utils/bcryptPassword";
import { generateToken } from "../../utils/jwt";
import { IUser } from "../user/user.interface"
import User from "../user/user.model";
import httpStatusCode from "http-status-codes";

const credentialLogin = async (payload: Partial<IUser>) => {
    const { email, password } = payload;

    const isUserExist = await User.findOne({ email })

    if (!isUserExist) {
        throw new AppError(httpStatusCode.BAD_REQUEST, "Email does not exist");
    }

    const ifPasswordMatched = await isPasswordMatch(password as string, isUserExist.password as string);
    if (!ifPasswordMatched) {
        throw new AppError(httpStatusCode.BAD_REQUEST, "Password does not matched");
    }

    const jwtPayload = {
        email: isUserExist.email,
        role: isUserExist.role,
        userId: isUserExist._id,
    }

    const accessToken = generateToken(jwtPayload, envVars.JWT_ACCESS_SECRET, envVars.JWT_ACCESS_EXPIRES);

    return {
        accessToken
    }
}

export const AuthServices = {
    credentialLogin
}