import bcryptjs from "bcryptjs";
import { envVars } from "../config/env";

export const hashedPassword = async (password: string) => await bcryptjs.hash(password, Number(envVars.BCRYPT_SALT_ROUND));

export const isPasswordMatch = async (password: string, hashedPassword: string) => await bcryptjs.compare(password, hashedPassword);