import { MemberModel } from '../models/memberModel.js';

export const MemberController = {
  /**
   * Mengambil daftar seluruh anggota perpustakaan
   * Route: GET /api/members
   */
  async getAllMembers(req, res) {
    try {
      const members = await MemberModel.getAll();
      res.json(members);
    } catch (err) {
      res.status(500).json({
        error: 'Gagal mengambil data anggota',
        message: err.message
      });
    }
  },

  /**
   * Mendaftarkan anggota baru ke sistem
   * Route: POST /api/members
   */
  async registerMember(req, res) {
    try {
      const newMember = await MemberModel.create(req.body);
      res.status(201).json({
        message: "Anggota berhasil didaftarkan!",
        data: newMember
      });
    } catch (err) {
      res.status(400).json({
        error: 'Gagal mendaftarkan anggota',
        message: err.message
      });
    }
  }
};