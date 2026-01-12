import { Router } from "express";
import { Role } from "../user/user.interface.js";
import { auth } from "../../middlewares/auth.js";
import { authControllers } from "./auth.controller.js";

const router = Router()

router.post('/register', authControllers.register)
router.post('/login', authControllers.credentialLogin)
router.post('/logout', auth(...Object.values(Role)), authControllers.logout)

export const authRoutes = router