import { BookModel } from '../models/bookModel.js';

export const BookController = {
  /**
   * Mengambil semua data buku dari database
   * Route: GET /api/books
   */
  async getAllBooks(req, res) {
    try {
      const books = await BookModel.getAll();
      res.json(books);
    } catch (err) {
      res.status(500).json({ 
        error: 'Gagal mengambil data buku',
        message: err.message 
      });
    }
  },

  /**
   * Menambahkan buku baru ke sistem
   * Route: POST /api/books
   */
  async createBook(req, res) {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).json(newBook);
    } catch (err) {
      res.status(400).json({ 
        error: 'Gagal menambahkan buku',
        message: err.message 
      });
    }
  }
};