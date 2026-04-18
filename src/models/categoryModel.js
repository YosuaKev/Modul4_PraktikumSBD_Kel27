import { pool } from '../config/db.js';

export const CategoryModel = {
  /**
   * Mengambil semua kategori buku
   * Diurutkan secara alfabetis (A-Z)
   */
  async getAll() {
    const query = 'SELECT * FROM categories ORDER BY name ASC';
    const result = await pool.query(query);
    return result.rows;
  },

  /**
   * Menambahkan kategori baru ke sistem
   */
  async create(name) {
    const query = `
      INSERT INTO categories (name) 
      VALUES ($1) 
      RETURNING *
    `;
    
    const result = await pool.query(query, [name]);
    return result.rows[0];
  }
};