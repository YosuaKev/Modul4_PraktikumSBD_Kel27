import { LoanModel } from '../models/loanModel.js';

export const LoanController = {
  /**
   * Mencatat transaksi peminjaman buku baru
   * Route: POST /api/loans
   */
  async createLoan(req, res) {
    const { book_id, member_id, due_date } = req.body;
    
    try {
      const loan = await LoanModel.createLoan(book_id, member_id, due_date);
      
      res.status(201).json({
        message: "Peminjaman berhasil dicatat!",
        data: loan
      });
    } catch (err) {
      // Menangani error seperti stok habis atau ID tidak ditemukan
      res.status(400).json({ 
        error: 'Gagal memproses peminjaman',
        message: err.message 
      });
    }
  },

  /**
   * Mendapatkan riwayat seluruh peminjaman
   * Route: GET /api/loans
   */
  async getLoans(req, res) {
    try {
      const loans = await LoanModel.getAllLoans();
      res.json(loans);
    } catch (err) {
      res.status(500).json({ 
        error: 'Gagal mengambil data peminjaman',
        message: err.message 
      });
    }
  }
};