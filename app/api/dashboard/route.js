// File: app/api/dashboard/route.js
import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        // 1. Lấy tổng doanh thu tháng này (Tháng 3/2026)
        const [doanhThuRes] = await pool.query(`
            SELECT SUM(DonGiaThueThucTe) as TongDoanhThu 
            FROM ChiTietDatSan 
            WHERE MONTH(NgaySuDung) = 3 AND YEAR(NgaySuDung) = 2026
        `);

        // 2. Lấy số lượng phiếu đặt sân trong ngày (Giả lập ngày 20/03/2026 để khớp Seed Data)
        const [phieuDatRes] = await pool.query(`
            SELECT COUNT(MaPhieuDat) as SoPhieu 
            FROM PhieuDatSan 
            WHERE DATE(NgayLapPhieu) = '2026-03-20'
        `);

        // 3. Lấy tổng số lượng khách hàng
        const [khachHangRes] = await pool.query(`
            SELECT COUNT(MaNguoiDung) as SoKhach FROM KhachHang
        `);

        // 4. Lấy 5 giao dịch gần nhất
        const [giaoDichRes] = await pool.query(`
            SELECT p.MaPhieuDat, n.TenNguoiDung, s.TenSan, p.TrangThai, p.NgayLapPhieu
            FROM PhieuDatSan p
            JOIN NguoiDung n ON p.MaKhachHang = n.MaNguoiDung
            JOIN ChiTietDatSan c ON p.MaPhieuDat = c.MaPhieuDat
            JOIN SanTheThao s ON c.MaSan = s.MaSan
            ORDER BY p.NgayLapPhieu DESC
            LIMIT 5
        `);

        return NextResponse.json({
            success: true,
            data: {
                tongDoanhThu: doanhThuRes[0].TongDoanhThu || 0,
                soPhieuHomNay: phieuDatRes[0].SoPhieu || 0,
                tongKhachHang: khachHangRes[0].SoKhach || 0,
                giaoDichGanNhat: giaoDichRes
            }
        }, { status: 200 });

    } catch (error) {
        console.error("Lỗi API Dashboard:", error);
        return NextResponse.json({ success: false, message: 'Lỗi máy chủ nội bộ' }, { status: 500 });
    }
}