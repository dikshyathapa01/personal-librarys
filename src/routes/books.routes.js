import express from 'express';
import {auth} from '../middlewares/auth.js';
import { createBook, getBooks, getBookById,deleteBook} from '../controllers/books.controller.js';

const router = express.Router();

router.post('/',createBook);
router.get('/',auth,getBooks);
router.get('/:id',getBookById);
router.delete("/:id",deleteBook)
export default router;
