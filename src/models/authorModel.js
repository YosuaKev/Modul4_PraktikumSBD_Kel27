import { pool } from '../config/db.js';

export const AuthorModel = {
  /**
   * Mengambil semua daftar penulis
   * Diurutkan secara alfabetis berdasarkan nama
   */
  async getAll() {
    const query = 'SELECT * FROM authors ORDER BY name ASC';
    const result = await pool.query(query);
    return result.rows;
  },

  /**
   * Menambahkan penulis baru ke database
   */
  async create(name, nationality) {
    const query = `
      INSERT INTO authors (name, nationality) 
      VALUES ($1, $2) 
      RETURNING *
    `;
    
    const result = await pool.query(query, [name, nationality]);
    return result.rows[0];
  }
};