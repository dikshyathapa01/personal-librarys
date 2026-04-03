import express from 'express';
import { createAuthor, getAuthors, getAuthorById } from '../controllers/authors.controller.js';

const router = express.Router();

router.post('/', createAuthor);
router.get('/', getAuthors);
router.get('/:id', getAuthorById);

export default router;
