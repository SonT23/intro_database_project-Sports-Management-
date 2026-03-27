import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

// 1. LẤY DANH SÁCH KHÁCH HÀNG (Cần JOIN để lấy cả trạng thái)
export async function GET() {
  try {
    const query = `
      SELECT nd.MaNguoiDung, nd.TenNguoiDung, nd.SoDienThoai, nd.TrangThaiHoatDong, kh.LoaiKhach, kh.DiemTichLuy
      FROM NguoiDung nd
      JOIN KhachHang kh ON nd.MaNguoiDung = kh.MaNguoiDung
      ORDER BY nd.MaNguoiDung DESC
    `;
    const [rows] = await pool.query(query);
    return NextResponse.json({ success: true, data: rows }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Lỗi lấy dữ liệu" }, { status: 500 });
  }
}

// 2. CẬP NHẬT THÔNG TIN HỒ SƠ (Dùng Transaction để bảo vệ 2 bảng)
export async function PUT(request) {
  const connection = await pool.getConnection();
  try {
    const { maNguoiDung, tenNguoiDung, soDienThoai, loaiKhach, diemTichLuy } = await request.json();

    await connection.beginTransaction();

    // Sửa bảng Cha (NguoiDung)
    await connection.query(
      `UPDATE NguoiDung SET TenNguoiDung = ?, SoDienThoai = ? WHERE MaNguoiDung = ?`,
      [tenNguoiDung, soDienThoai, maNguoiDung]
    );

    // Sửa bảng Con (KhachHang)
    await connection.query(
      `UPDATE KhachHang SET LoaiKhach = ?, DiemTichLuy = ? WHERE MaNguoiDung = ?`,
      [loaiKhach, diemTichLuy, maNguoiDung]
    );

    await connection.commit();
    connection.release();
    return NextResponse.json({ success: true, message: "Cập nhật hồ sơ thành công!" });
  } catch (error) {
    await connection.rollback();
    connection.release();
    return NextResponse.json({ success: false, message: "Lỗi hệ thống khi cập nhật!" }, { status: 500 });
  }
}

// 3. CHUYỂN ĐỔI TRẠNG THÁI (Khóa / Mở khóa tài khoản)
export async function PATCH(request) {
  try {
    const { maNguoiDung, trangThaiMoi } = await request.json();
    
    await pool.query(
      `UPDATE NguoiDung SET TrangThaiHoatDong = ? WHERE MaNguoiDung = ?`,
      [trangThaiMoi, maNguoiDung]
    );

    const msg = trangThaiMoi === 1 ? "Đã mở khóa tài khoản!" : "Đã khóa tài khoản thành công!";
    return NextResponse.json({ success: true, message: msg });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Lỗi khi đổi trạng thái!" }, { status: 500 });
  }
}

// Thêm hàm POST vào file app/api/khach-hang/route.js hiện tại

export async function POST(request) {
  const connection = await pool.getConnection();
  try {
    const { tenNguoiDung, soDienThoai, loaiKhach } = await request.json();
    
    // Bắt đầu Transaction bảo vệ 2 bảng
    await connection.beginTransaction();

    // 1. Tự động phát sinh Mã Người Dùng (VD: KH + Timestamp)
    const maNguoiDungMoi = `KH${Date.now().toString(36).toUpperCase()}`.substring(0, 10);

    // 2. Thêm vào bảng Cha (NguoiDung) với trạng thái mặc định là 1 (Hoạt động)
    await connection.query(
      `INSERT INTO NguoiDung (MaNguoiDung, TenNguoiDung, SoDienThoai, MatKhau, TrangThaiHoatDong) VALUES (?, ?, ?, 123456,1)`,
      [maNguoiDungMoi, tenNguoiDung, soDienThoai]
    );

    // 3. Thêm vào bảng Con (KhachHang) với điểm tích lũy mặc định là 0
    await connection.query(
      `INSERT INTO KhachHang (MaNguoiDung, LoaiKhach, DiemTichLuy) VALUES (?, ?, 0)`,
      [maNguoiDungMoi, loaiKhach]
    );

    // Xác nhận lưu
    await connection.commit();
    connection.release();
    
    return NextResponse.json({ success: true, message: "Thêm khách hàng mới thành công!" }, { status: 201 });
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error("Lỗi POST khách hàng:", error);
    return NextResponse.json({ success: false, message: "Lỗi hệ thống khi thêm mới!" }, { status: 500 });
  }
}