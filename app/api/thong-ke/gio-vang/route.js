import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        // Tìm ca có nhiều người đặt nhất (LIMIT 1)
        const query = `
            SELECT kg.TenKhungGio, kg.ThoiGianBatDau, kg.ThoiGianKetThuc, COUNT(ct.MaKhungGio) AS TongLuotDat 
            FROM KhungGio kg 
            JOIN ChiTietDatSan ct ON kg.MaKhungGio = ct.MaKhungGio 
            GROUP BY kg.MaKhungGio, kg.TenKhungGio, kg.ThoiGianBatDau, kg.ThoiGianKetThuc
            HAVING COUNT(ct.MaKhungGio) >= ALL (
                SELECT COUNT(ct_in.MaKhungGio)
                FROM ChiTietDatSan ct_in
                GROUP BY ct_in.MaKhungGio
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