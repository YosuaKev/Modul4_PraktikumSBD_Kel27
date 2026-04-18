import { pool } from '../config/db.js';

export const LoanModel = {
  /**
   * Mencatat peminjaman buku baru (dengan Database Transaction)
   */
  async createLoan(book_id, member_id, due_date) {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      // 1. Cek ketersediaan buku
      const bookCheck = await client.query(
        'SELECT available_copies FROM books WHERE id = $1',
        [book_id]
      );

      if (bookCheck.rows.length === 0) {
        throw new Error('Buku tidak ditemukan.');
      }

      if (bookCheck.rows[0].available_copies <= 0) {
        throw new Error('Buku sedang tidak tersedia (stok habis).');
      }

      // 2. Kurangi stok buku
      await client.query(
        'UPDATE books SET available_copies = available_copies - 1 WHERE id = $1',
        [book_id]
      );

      // 3. Catat transaksi peminjaman
      const loanQuery = `
        INSERT INTO loans (book_id, member_id, due_date)  
        VALUES ($1, $2, $3) 
        RETURNING *
      `;
      const result = await client.query(loanQuery, [book_id, member_id, due_date]);

      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  /**
   * Mengambil semua data peminjaman beserta info buku dan member
   */
  async getAllLoans() {
    const query = `
      SELECT 
        l.*, 
        b.title AS book_title, 
        m.full_name AS member_name  
      FROM loans l
      JOIN books b ON l.book_id = b.id
      JOIN members m ON l.member_id = m.id
      ORDER BY l.loan_date DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }
};