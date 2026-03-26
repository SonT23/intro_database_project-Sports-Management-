import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        // LOGIC MỚI: Tìm Khách VIP dựa trên tổng tiền Thuê Sân (Không dùng Hóa Đơn Dịch Vụ nữa)
        const query = `
           SELECT n.MaNguoiDung, n.TenNguoiDung, n.SoDienThoai, SUM(ct.DonGiaThueThucTe) AS TongTienChiTieu
            FROM NguoiDung n
            JOIN KhachHang kh ON n.MaNguoiDung = kh.MaNguoiDung
            JOIN PhieuDatSan pds ON kh.MaNguoiDung = pds.MaKhachHang
            JOIN ChiTietDatSan ct ON pds.MaPhieuDat = ct.MaPhieuDat
            GROUP BY n.MaNguoiDung, n.TenNguoiDung, n.SoDienThoai
            HAVING SUM(ct.DonGiaThueThucTe) >= ALL (
                SELECT SUM(ct_in.DonGiaThueThucTe)
                FROM PhieuDatSan pds_in 
                JOIN ChiTietDatSan ct_in ON pds_in.MaPhieuDat = ct_in.MaPhieuDat
                GROUP BY pds_in.MaKhachHang
            );
        `;
        
        const [rows] = await pool.query(query);

        // Trả về mảng rỗng nếu chưa có ai đặt sân, ngược lại trả về Data
        if (rows.length === 0) {
            return NextResponse.json({ success: true, data: [] }, { status: 200 });
        }

        return NextResponse.json({ success: true, data: rows }, { status: 200 });

    } catch (error) {
        console.error("LỖI SQL THỐNG KÊ KHÁCH VIP:", error);
        return NextResponse.json({ success: false, message: "Lỗi trích xuất dữ liệu Khách VIP" }, { status: 500 });
    }
}