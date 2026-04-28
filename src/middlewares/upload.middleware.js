import multer from "multer";
import cloudinaryStoragePkg from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const { CloudinaryStorage } = cloudinaryStoragePkg;

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder:"products",
        allowed_formats:["jpg", "png","jpeg"]
    }
});

export const upload = multer({storage});