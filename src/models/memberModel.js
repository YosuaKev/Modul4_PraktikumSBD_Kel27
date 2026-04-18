import { pool } from '../config/db.js';

export const MemberModel = {
  /**
   * Mengambil semua daftar anggota perpustakaan
   * Diurutkan berdasarkan tanggal bergabung terbaru
   */
  async getAll() {
    const query = 'SELECT * FROM members ORDER BY joined_at DESC';
    const result = await pool.query(query);
    return result.rows;
  },

  /**
   * Menambahkan anggota baru ke sistem
   */
  async create(data) {
    const { full_name, email, member_type } = data;
    const query = `
      INSERT INTO members (full_name, email, member_type) 
      VALUES ($1, $2, $3) 
      RETURNING *
    `;
    
    const result = await pool.query(query, [
      full_name, 
      email, 
      member_type
    ]);
    
    return result.rows[0];
  },
};