import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const query = `
      SELECT nd.MaNguoiDung, nd.TenNguoiDung, nd.SoDienThoai, nd.TrangThaiHoatDong, nv.ChucVu
      FROM NguoiDung nd
      JOIN NhanVien nv ON nd.MaNguoiDung = nv.MaNguoiDung
      ORDER BY nd.MaNguoiDung DESC
    `;
    const [rows] = await pool.query(query);
    return NextResponse.json({ success: true, data: rows }, { status: 200 });
  } catch (error) {
    console.error("LỖI SQL BACKEND (GET):", error);
    return NextResponse.json({ success: false, message: "Lỗi lấy dữ liệu nhân sự" }, { status: 500 });
  }
}

export async function POST(request) {
  const connection = await pool.getConnection();
  try {
    const { tenNguoiDung, soDienThoai, chucVu } = await request.json();
    
    await connection.beginTransaction();

    const maNhanVienMoi = `NV${Date.now().toString(36).toUpperCase()}`.substring(0, 10);

    await connection.query(
      `INSERT INTO NguoiDung (MaNguoiDung, TenNguoiDung, SoDienThoai, TrangThaiHoatDong) VALUES (?, ?, ?, 1)`,
      [maNhanVienMoi, tenNguoiDung, soDienThoai]
    );

    // Đã đổi VaiTro thành ChucVu
    await connection.query(
      `INSERT INTO NhanVien (MaNguoiDung, ChucVu) VALUES (?, ?)`,
      [maNhanVienMoi, chucVu]
    );

    await connection.commit();
    connection.release();
    
    return NextResponse.json({ success: true, message: "Tuyển dụng nhân sự thành công!" }, { status: 201 });
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error("LỖI SQL BACKEND (POST):", error);
    return NextResponse.json({ success: false, message: "Lỗi hệ thống khi thêm nhân sự!" }, { status: 500 });
  }
}

export async function PUT(request) {
  const connection = await pool.getConnection();
  try {
    const { maNguoiDung, tenNguoiDung, soDienThoai, chucVu } = await request.json();

    await connection.beginTransaction();

    await connection.query(
      `UPDATE NguoiDung SET TenNguoiDung = ?, SoDienThoai = ? WHERE MaNguoiDung = ?`,
      [tenNguoiDung, soDienThoai, maNguoiDung]
    );

    // Đã đổi VaiTro thành ChucVu
    await connection.query(
      `UPDATE NhanVien SET ChucVu = ? WHERE MaNguoiDung = ?`,
      [chucVu, maNguoiDung]
    );

    await connection.commit();
    connection.release();
    return NextResponse.json({ success: true, message: "Cập nhật hồ sơ nhân sự thành công!" });
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error("LỖI SQL BACKEND (PUT):", error);
    return NextResponse.json({ success: false, message: "Lỗi hệ thống khi cập nhật!" }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const { maNguoiDung, trangThaiMoi } = await request.json();
    
    await pool.query(
      `UPDATE NguoiDung SET TrangThaiHoatDong = ? WHERE MaNguoiDung = ?`,
      [trangThaiMoi, maNguoiDung]
    );

    const msg = trangThaiMoi === 1 ? "Đã khôi phục quyền làm việc!" : "Đã đình chỉ nhân viên thành công!";
    return NextResponse.json({ success: true, message: msg });
  } catch (error) {
    console.error("LỖI SQL BACKEND (PATCH):", error);
    return NextResponse.json({ success: false, message: "Lỗi khi đổi trạng thái làm việc!" }, { status: 500 });
  }
}