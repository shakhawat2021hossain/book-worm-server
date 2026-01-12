import { Router } from "express";
import { auth } from "../../middlewares/auth.js";
import { Role } from "./user.interface.js";
import { userController } from "./user.controller.js";

const router = Router();


// Protected routes
router.get("/profile", auth(Role.ADMIN, Role.USER), userController.getProfile);
router.patch("/profile", auth(Role.ADMIN, Role.USER), userController.updateProfile);
router.post("/shelf", auth(Role.USER), userController.addBookToShelf);
router.patch("/shelf/progress", auth(Role.USER), userController.updateReadingProgress);

// Admin only
router.get("/get-all", auth("ADMIN"), userController.getAllUsers); // View all users
router.patch("/update-role", auth("ADMIN"), userController.changeUserRole); // Change role
router.delete("/:userId", auth("ADMIN"), userController.deleteUser); // Delete user


export const userRoutes = router;
