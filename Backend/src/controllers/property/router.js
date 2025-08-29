import express from "express";
const router = express.Router();
import propertyController from "./controller.js";
import { authenticateToken, authorizeRole } from "../../middlewares/authMiddleware.js";
import { processPropertyImages, uploadPropertyImages } from "../../middlewares/uploadPropertyImages.js";

router.post("/", authenticateToken, authorizeRole("admin"), uploadPropertyImages.array("images", 5), processPropertyImages, propertyController.createProperty);
router.get("/", propertyController.getProperties);
router.get("/:id", propertyController.getPropertyById);
// router.put("/", authenticateToken, authorizeRole("admin"), uploadPropertyImages.array("images", 5), propertyController.updateProperty);
router.delete("/:id", authenticateToken, authorizeRole("admin"), propertyController.deleteProperty);

export default router;
