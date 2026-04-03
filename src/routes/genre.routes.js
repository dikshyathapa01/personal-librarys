import { Router } from "express";
import {createGenre,getAllGenres,getGenreById,updateGenre, deleteGenre} from "../controllers/genre.controller.js";

const router = Router();

router.get("/", getAllGenres);
router.post("/", createGenre);
router.get("/:id", getGenreById);
router.put("/:id", updateGenre);
router.delete("/:id", deleteGenre)

export default router;
