import { Router } from "express";
import { auth } from "../../middlewares/auth.js";
import { Role } from "./user.interface.js";
import { userController } from "./user.controller.js";

const router = Router();


router.get("/profile", auth(Role.ADMIN, Role.USER), userController.getProfile);
router.patch("/profile", auth(Role.ADMIN, Role.USER), userController.updateProfile);
router.post("/add-to-shelf", auth(Role.USER), userController.addBookToShelf);
router.patch("/update-progress", auth(Role.USER), userController.updateReadingProgress);

// Admin only
router.get("/get-all", auth("ADMIN"), userController.getAllUsers);
router.patch("/update-role", auth("ADMIN"), userController.changeUserRole); 
router.delete("/:userId", auth("ADMIN"), userController.deleteUser); 


export const userRoutes = router;
