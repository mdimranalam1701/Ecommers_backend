import bcrypt from "bcryptjs";
import { User } from "../user/user.model.js";

export const registerUser = async (data) => {
    const { name, email, password, role} = data;

    // 1. Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new ApiError(400, "User already exists");
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role
    });

    return user;
};

import jwt from "jsonwebtoken";

export const loginUser = async (data) => {
    const { email, password } = data;

    // 1. Find user (include password)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        throw new Error("Invalid credentials");
    }

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    // 3. Access  token(short life)
    const accesstoken = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
    );

    //refresh token(long life)
    const refreshToken = jwt.sign(
        {id: user._id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
    );

    //save refresh token in db
    user.refreshToken = refreshToken;
    await user.save();

    return { user, accesstoken, refreshToken };
};