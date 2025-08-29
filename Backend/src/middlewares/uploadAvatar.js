import multer from "multer";
import path from "path";
import sharp from "sharp";
import { fileURLToPath } from "url";
import fs from "fs";

// Fix __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Storage (temp before processing)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadPath = path.join(__dirname, "../../public/avatar");
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
        cb(null, uniqueName);
    }
});

export const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowed = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
        if (allowed.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only jpg, png, jpeg, webp allowed"));
        }
    }
});

// Middleware to crop/resize image
export const processAvatar = async (req, res, next) => {
    if (!req.file) return next();

    try {
        const filePath = path.join(__dirname, "../../public/avatar", req.file.filename);

        // Process with sharp → resize 1:1, crop center
        await sharp(filePath)
            .resize(400, 400, { fit: "cover" }) // 1:1 ratio
            .toFile(filePath + "_tmp");

        // Replace old file with new processed one
        fs.renameSync(filePath + "_tmp", filePath);

        // Save accessible URL in req for DB update
        req.imageUrl = `${req.protocol}://${req.get("host")}/avatar/${req.file.filename}`;
        next();
    } catch (err) {
        next(err);
    }
};
