import { registerUser } from "./auth.service.js";

export const register = async (req, res) => {
    try {
        const user = await registerUser(req.body);

        res.status(201).json({
            message: "User registered",
            user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

import { loginUser } from "./auth.service.js";

export const login = async (req, res) => {
    try {
        const data = await loginUser(req.body);

        res.json({
            message: "Login successful",
            ...data
        });
    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};

// 🔥 REFRESH TOKEN (NEW)
export const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ message: "No refresh token" });
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        const user = await User.findById(decoded.id).select("+refreshToken");

        if (!user || user.refreshToken !== refreshToken) {
            return res.status(403).json({ message: "Invalid refresh token" });
        }

        const newAccessToken = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        res.json({ accessToken: newAccessToken });

    } catch (error) {
        res.status(403).json({ message: "Token expired or invalid" });
    }
};