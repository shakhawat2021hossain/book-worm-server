import { Router } from "express";
import { bookController } from "./book.controller.js";
import { auth } from "../../middlewares/auth.js";

const router = Router();

router.post("/create", auth("ADMIN"), bookController.createBook);
router.get("/all", bookController.getAllBooks);
router.get("/:id", bookController.getSingleBook);
router.patch("/:id", auth("ADMIN"), bookController.updateBook);
router.delete("/:id", auth("ADMIN"), bookController.deleteBook);

export const bookRoutes = router;
