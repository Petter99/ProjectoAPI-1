import express from 'express';
import * as booksController from './controllers/bookController.js';

const router = express.Router();

router.get("/books", booksController.getAll);
router.post("/insertbook", booksController.create);
router.delete("/deletebook/:id", booksController.deleteById);
router.put("/updatebook/:id", booksController.updateById);

export default router;