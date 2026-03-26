import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const query = `
            SELECT s.MaSan, s.TenSan, COUNT(ct.MaSan) AS TongLuotDat 
            FROM SanTheThao s 
            LEFT JOIN ChiTietDatSan ct ON s.MaSan = ct.MaSan 
            GROUP BY s.MaSan, s.TenSan
            HAVING COUNT(ct.MaSan) <= ALL (
                SELECT COUNT(ct_in.MaSan)
                FROM SanTheThao s_in
                LEFT JOIN ChiTietDatSan ct_in ON s_in.MaSan = ct_in.MaSan
                GROUP BY s_in.MaSan
            );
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