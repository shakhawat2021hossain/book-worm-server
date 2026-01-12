import { Router } from "express";
import { auth } from "../../middlewares/auth.js";
import { Role } from "../user/user.interface.js";
import { genreControllers } from "./genre.controller.js";

const router = Router();

router.post("/create", auth(Role.ADMIN), genreControllers.createGenre);
router.get("/all", genreControllers.getAllGenres);
router.get("/:id", genreControllers.getSingleGenre);
router.patch("/:id", auth(Role.ADMIN), genreControllers.updateGenre);
router.delete("/:id", auth(Role.ADMIN), genreControllers.deleteGenre);

export const genreRoutes = router;

