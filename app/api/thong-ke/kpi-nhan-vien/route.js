import pool from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        // Đếm số lượng phiếu đặt sân do từng nhân viên lập
        const query = `
            SELECT n.TenNguoiDung, COUNT(p.MaPhieuDat) AS SoLuongPhieu 
            FROM NguoiDung n 
            JOIN PhieuDatSan p ON n.MaNguoiDung = p.MaNhanVien 
            GROUP BY n.MaNguoiDung 
            ORDER BY SoLuongPhieu DESC;
        `;
        const [rows] = await pool.query(query);
        return NextResponse.json({ success: true, data: rows }, { status: 200 });
    } catch (error) {
        console.error("Lỗi API Thống kê YC4:", error);
        return NextResponse.json({ success: false, message: 'Lỗi máy chủ nội bộ' }, { status: 500 });
    }
}