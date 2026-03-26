// File: app/api/dat-san/route.js
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Truy vấn JOIN 3 bảng để lấy đầy đủ thông tin định danh
    const query = `
      SELECT 
        p.MaPhieuDat, 
        p.NgayLapPhieu, 
        kh.TenNguoiDung AS TenKhachHang, 
        nv.TenNguoiDung AS TenNhanVien, 
        p.TrangThai
      FROM PhieuDatSan p
      JOIN NguoiDung kh ON p.MaKhachHang = kh.MaNguoiDung
      JOIN NguoiDung nv ON p.MaNhanVien = nv.MaNguoiDung
      ORDER BY p.NgayLapPhieu DESC
    `;
    
    const [rows] = await pool.query(query);

    return NextResponse.json({ 
      success: true, 
      message: "Trích xuất danh sách phiếu đặt thành công",
      data: rows 
    }, { status: 200 });

  } catch (error) {
    console.error("Lỗi API get dat-san:", error);
    return NextResponse.json({ 
        success: false, 
        message: "Lỗi Server Nội Bộ", 
        error: error.message 
    }, { status: 500 });
  }
}
// Thêm hàm này vào dưới hàm GET trong app/api/dat-san/route.js

export async function POST(request) {
  const connection = await pool.getConnection(); // Lấy connection riêng để chạy Transaction
  try {
    const body = await request.json();
    const { maKhachHang, maSan, maKhungGio, ngaySuDung, trangThai } = body;

    // 1. KIỂM TRA ĐỤNG LỊCH (QUAN TRỌNG NHẤT)
    const [checkExist] = await connection.query(
      `SELECT MaPhieuDat FROM ChiTietDatSan WHERE MaSan = ? AND MaKhungGio = ? AND NgaySuDung = ?`,
      [maSan, maKhungGio, ngaySuDung]
    );
    
    if (checkExist.length > 0) {
      connection.release();
      return NextResponse.json({ success: false, message: "Sân này đã có người đặt trong khung giờ này!" }, { status: 400 });
    }

    // 2. LẤY ĐƠN GIÁ THUÊ MẶC ĐỊNH TỪ LOẠI SÂN
    const [giaRes] = await connection.query(
      `SELECT l.DonGiaThueMacDinh FROM SanTheThao s JOIN LoaiSan l ON s.MaLoaiSan = l.MaLoaiSan WHERE s.MaSan = ?`,
      [maSan]
    );
    const donGia = giaRes[0]?.DonGiaThueMacDinh || 0;

    // 3. BẮT ĐẦU TRANSACTION
    await connection.beginTransaction();

    // Tạo mã phiếu ngẫu nhiên (VD: PD-1711234567)
    const maPhieuMoi = `PD-${Math.floor(Date.now() / 1000)}`; 
    const maNhanVienHienTai = 'NV01'; // Hardcode tạm nhân viên đang đăng nhập

    // Insert bảng Cha
    await connection.query(
      `INSERT INTO PhieuDatSan (MaPhieuDat, NgayLapPhieu, TrangThai, MaKhachHang, MaNhanVien) VALUES (?, NOW(), ?, ?, ?)`,
      [maPhieuMoi, trangThai, maKhachHang, maNhanVienHienTai]
    );

    // Insert bảng Con
    await connection.query(
      `INSERT INTO ChiTietDatSan (MaPhieuDat, MaSan, MaKhungGio, NgaySuDung, DonGiaThueThucTe) VALUES (?, ?, ?, ?, ?)`,
      [maPhieuMoi, maSan, maKhungGio, ngaySuDung, donGia]
    );

    // XÁC NHẬN LƯU
    await connection.commit();
    connection.release();

    return NextResponse.json({ success: true, message: "Đặt sân thành công!" }, { status: 200 });

  } catch (error) {
    await connection.rollback(); // Nếu lỗi thì hủy bỏ toàn bộ thao tác, không lưu nửa vời
    connection.release();
    console.error("Lỗi POST đặt sân:", error);
    return NextResponse.json({ success: false, message: "Lỗi hệ thống khi lưu phiếu." }, { status: 500 });
  }
}