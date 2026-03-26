import { NextResponse } from 'next/server';
import pool from '@/lib/db'; // Đường dẫn import file cấu hình db

export async function GET() {
  try {
    // Lấy kết nối từ pool và chạy một câu query kiểm tra cơ bản
    const [rows] = await pool.query('SELECT "Kết nối Database thành công, sẵn sàng code đồ án!" AS message');

    return NextResponse.json({ success: true, data: rows });
  } catch (error) {
    console.error("Lỗi kết nối DB:", error);
    return NextResponse.json(
      { success: false, error: "Không thể kết nối Database. Hãy kiểm tra lại file .env" },
      { status: 500 }
    );
  }
}