import User from "../models/user.model.js";
import { HTTP_STATUS, RESPONSE_STATUS } from "../utils/constant.js";
import { comparePasswords, hashPassword } from "../utils/index.js";
import { RESPONSE_MESSAGES } from "../utils/response.js";
import jwt from 'jsonwebtoken';



export const createUser = async (payload) => {
    try {

        // 1️⃣ Check if email already exists
        const existingUser = await User.findOne({ email: payload.email });

        if (existingUser) {
            return {
                status: RESPONSE_STATUS.ERROR,
                message: RESPONSE_MESSAGES.ALREADY_EXISTS("Email"),
                httpStatus: HTTP_STATUS.BAD_REQUEST,
            };
        }

        // 2️⃣ Hash password
        payload.password = await hashPassword(payload.password);

        // 3️⃣ Create user
        const user = await User.create(payload);

        // 4️⃣ Generate JWT Token
        const token = jwt.sign(
            {
                userId: user._id,
                name: user.name,
                email: user.email,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5️⃣ Return only token + status
        return {
            status: RESPONSE_STATUS.SUCCESS,
            httpStatus: HTTP_STATUS.SUCCESS,
            message: RESPONSE_MESSAGES.CREATED("User"),
            token,
        };

    } catch (error) {
        throw error;
    }
};

export const loginUser = async (payload) => {
    try {

        // 1️⃣ Check if email already exists
        const user = await User.findOne({ email: payload.email });

        if (!user || !(await comparePasswords(payload.password, user.password || ""))) {
            return {
                status: RESPONSE_STATUS.ERROR,
                message: RESPONSE_MESSAGES.INVALID_CREDENTIALS,
                httpStatus: HTTP_STATUS.UNAUTHORIZED,
            };
        }

        // 4️⃣ Generate JWT Token
        const token = jwt.sign(
            {
                userId: user._id,
                name: user.name,
                email: user.email,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 5️⃣ Return only token + status
        return {
            status: RESPONSE_STATUS.SUCCESS,
            httpStatus: HTTP_STATUS.SUCCESS,
            message: RESPONSE_MESSAGES.LOGIN_SUCCESS,
            token,
        };

    } catch (error) {
        throw error;
    }
};

export const getAllUsers = async (payload) => {
    const user = await User.findOne({ _id: payload.userId }); // Use the user object passed in
    if (user && user.role != 1) {
        return {
            status: RESPONSE_STATUS.ERROR,
            message: RESPONSE_MESSAGES.UNAUTHORIZED,
            httpStatus: HTTP_STATUS.UNAUTHORIZED,
        };
    }
    return await User.find();
};

export const getUserById = async (id) => {
    return await User.findById(id);
};

export const updateUser = async (id, data) => {
    return await User.findByIdAndUpdate(id, data, { new: true });
};

export const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};
