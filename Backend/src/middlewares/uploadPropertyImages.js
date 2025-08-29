import multer from "multer";
import path from "path";
import fs from "fs";
import sharp from "sharp";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

// Fix __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = process.env.BASE_URL;

// Storage for uploaded files (temp before processing)
const storage = multer.diskStorage({
    destination: function (_, __, cb) {
        const dir = path.join(__dirname, "../../public/properties");
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: function (_, file, cb) {
        cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
    },
});

export const uploadPropertyImages = multer({ storage });

// Middleware to crop images to 16:9 ratio and return path + url
export const processPropertyImages = async (req, _, next) => {
    if (!req.files || req.files.length === 0) return next();

    try {
        req.propertyImages = [];

        for (const file of req.files) {
            // Generate a new filename for the processed image
            const processedFilename = "processed-" + file.filename;
            const outputPath = path.join(__dirname, "../../public/properties", processedFilename);

            // Resize and save as a new file
            await sharp(file.path)
                .resize({ width: 1280, height: 720, fit: "cover" })
                .toFile(outputPath);

            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }

            // Public URL (assuming /public is served statically as /)
            const fileUrl = `${BASE_URL}/properties/${processedFilename}`;

            req.propertyImages.push(fileUrl);
        }
        next();
    } catch (err) {
        next(err);
    }
};
