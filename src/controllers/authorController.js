import { AuthorModel } from '../models/authorModel.js';

export const AuthorController = {
  /**
   * Mengambil daftar seluruh penulis
   * Route: GET /api/authors
   */
  async getAuthors(req, res) {
    try {
      const authors = await AuthorModel.getAll();
      res.json(authors);
    } catch (err) {
      res.status(500).json({
        error: 'Gagal mengambil data penulis',
        message: err.message
      });
    }
  },

  /**
   * Menambahkan penulis baru ke sistem
   * Route: POST /api/authors
   */
  async addAuthor(req, res) {
    try {
      const { name, nationality } = req.body;
      const author = await AuthorModel.create(name, nationality);
      
      res.status(201).json(author);
    } catch (err) {
      res.status(400).json({
        error: 'Gagal menambahkan penulis',
        message: err.message
      });
    }
  }
};