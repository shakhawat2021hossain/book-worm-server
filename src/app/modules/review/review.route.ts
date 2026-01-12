import { Router } from "express";
import { auth } from "../../middlewares/auth.js";
import { Role } from "../user/user.interface.js";
import { reviewControllers } from "./review.controller.js";

const router = Router();


router.post("/create", auth(Role.USER), reviewControllers.createReview);
router.get("/pending", auth(Role.ADMIN), reviewControllers.getPendingReviews);
router.patch("/:id/status", auth(Role.ADMIN), reviewControllers.updateReviewStatus);

router.get("/:bookId", auth(Role.USER), reviewControllers.getBookReviews);
router.delete("/:id", auth(Role.USER), reviewControllers.deleteReview);

export const reviewRoutes = router
