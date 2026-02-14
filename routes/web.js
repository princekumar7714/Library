import express from 'express';
const router  = express.Router();
import BookController from '../controllers/BooksController.js';

router.get('/', BookController.getAllBooks);
router.post('/', BookController.AddBooks);
router.get('/edit/:id', BookController.editBook);
router.post('/edit/:id', BookController.updateBook);
router.get('/deletebooks/:id', BookController.DeleteBook);
router.get('/:id', BookController.getSingleBook);
export default router;