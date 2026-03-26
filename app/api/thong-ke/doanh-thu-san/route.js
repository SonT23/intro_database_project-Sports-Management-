import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const query = `
        SELECT s.TenSan, SUM(ct.DonGiaThueThucTe) AS TongDoanhThu 
        FROM SanTheThao s 
        JOIN ChiTietDatSan ct ON s.MaSan = ct.MaSan 
        GROUP BY s.MaSan 
        ORDER BY TongDoanhThu DESC;
        `;

        const [rows] = await pool.query(query);

        if (rows.length === 0) {
            return NextResponse.json({ success: true, data: [] }, { status: 200 });
        }

        return NextResponse.json({ success: true, data: rows }, { status: 200 });

    } catch (error) {
        console.error("LỖI SQL THỐNG KÊ KHÁCH VIP:", error);
        return NextResponse.json({ success: false, message: "Lỗi trích xuất dữ liệu Khách VIP" }, { status: 500 });
    }
}