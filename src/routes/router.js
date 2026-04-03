//It is a router file generally used  to manage all the routes and routes files
import { Router } from "express";
import userRoutes from "./user.routes.js";
import genreRoutes from "./genre.routes.js";
import authorsRoutes from "./authors.routes.js";
import bookRoutes from './books.routes.js';
import userReadRoutes from './userRead.routes.js';
import noteRoutes from './note.routes.js';
const router = Router();

router.use("/users", userRoutes);
router.use("/genre", genreRoutes);  
router.use("/authors",authorsRoutes);
router.use('/books', bookRoutes);
router.use('/user_reads', userReadRoutes);
router.use('/notes', noteRoutes);
export default router;
