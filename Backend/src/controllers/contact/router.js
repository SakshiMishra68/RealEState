import express from "express";
const router = express.Router();
import contactController from "./controller.js";
import { authenticateToken, authorizeRole } from "../../middlewares/authMiddleware.js";

// Public create (anyone can submit contact form)
router.post("/", contactController.createContact);

// Protected routes (only admin can view/delete contacts)
router.get("/", authenticateToken, authorizeRole("admin"), contactController.getContacts);
router.get("/:id", authenticateToken, authorizeRole("admin"), contactController.getContactById);
router.delete("/:id", authenticateToken, authorizeRole("admin"), contactController.deleteContact);
router.get("/status/:status", authenticateToken, authorizeRole("admin"), contactController.getContactByStatus);
router.patch("/updateStatus/:id", authenticateToken, authorizeRole("admin"), contactController.updateContactStatus);

export default router;
