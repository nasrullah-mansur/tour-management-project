/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express"
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status-codes";
import cacheAsync from "../../utils/cacheAsync";
import { AuthServices } from "./auth.service";

const credentialLogin = cacheAsync(async (req: Request, res: Response, next: NextFunction) => {

    const loginInfo = await AuthServices.credentialLogin(req.body);

    sendResponse(res, {
        success: true,
        statusCode: httpStatus.OK,
        message: "user logged in successfully",
        data: loginInfo,
    })
})

export const AuthControllers = {
    credentialLogin
}