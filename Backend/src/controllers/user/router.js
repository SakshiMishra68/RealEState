import express from 'express';
const router = express.Router();
import userController from "./controller.js";
import { upload, processAvatar } from "../../middlewares/uploadAvatar.js";
import {authenticateToken, authorizeRole} from "../../middlewares/authMiddleware.js";

router.post("/", userController.createUser);
router.get("/",authenticateToken,authorizeRole('user','admin'), userController.getUsers);
router.get("/:id",authenticateToken,authorizeRole('user','admin'), userController.getUserById);
router.put("/",authenticateToken,authorizeRole('user','admin'), userController.updateUser);
router.delete("/:id",authenticateToken,authorizeRole('user','admin'), userController.deleteUser);
router.post("/login", userController.login);

export default router;
