import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Chạy 3 truy vấn song song để tiết kiệm thời gian
    const [khachHangRes, sanRes, khungGioRes] = await Promise.all([
      pool.query(`SELECT kh.MaNguoiDung, n.TenNguoiDung FROM KhachHang kh JOIN NguoiDung n ON kh.MaNguoiDung = n.MaNguoiDung`),
      pool.query(`SELECT MaSan, TenSan FROM SanTheThao WHERE TrangThaiHoatDong = 1`),
      pool.query(`SELECT MaKhungGio, TenKhungGio FROM KhungGio ORDER BY ThoiGianBatDau ASC`)
    ]);

    return NextResponse.json({ 
      success: true, 
      data: {
        khachHang: khachHangRes[0],
        san: sanRes[0],
        khungGio: khungGioRes[0]
      }
    }, { status: 200 });
  } catch (error) {
    console.error("Lỗi lấy form data:", error);
    return NextResponse.json({ success: false, message: "Lỗi máy chủ" }, { status: 500 });
  }
}