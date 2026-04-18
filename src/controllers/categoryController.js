import { CategoryModel } from '../models/categoryModel.js';

export const CategoryController = {
  /**
   * Mengambil semua daftar kategori buku
   * Route: GET /api/categories
   */
  async getCategories(req, res) {
    try {
      const categories = await CategoryModel.getAll();
      res.json(categories);
    } catch (err) {
      res.status(500).json({
        error: 'Gagal mengambil data kategori',
        message: err.message
      });
    }
  },

  /**
   * Menambahkan kategori baru ke sistem
   * Route: POST /api/categories
   */
  async addCategory(req, res) {
    try {
      const { name } = req.body;
      const category = await CategoryModel.create(name);
      
      res.status(201).json(category);
    } catch (err) {
      res.status(400).json({
        error: 'Gagal menambahkan kategori',
        message: err.message
      });
    }
  }
};