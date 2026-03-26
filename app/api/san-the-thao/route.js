import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const loaiSanFilter = searchParams.get('loaiSan');
    
    // 1. Lấy tham số phân trang
    const page = parseInt(searchParams.get('page')) || 1;
    // SỬA LỖI CHÍNH: Nâng giới hạn mặc định lên 100 thay vì 2
    const limit = parseInt(searchParams.get('limit')) || 100; 
    const offset = (page - 1) * limit;

    // 2. Khởi tạo mảng điều kiện an toàn (thêm s. để xác định rõ bảng SanTheThao)
    let whereClause = 'WHERE s.TrangThaiHoatDong = 1';
    const queryParams = [];

    // 3. Xử lý logic lọc theo loại sân
    if (loaiSanFilter) {
      const filterKeyword = `%${loaiSanFilter.toLowerCase().replace(/-/g, ' ')}%`;
      whereClause += ' AND LOWER(ls.TenLoaiSan) LIKE ?';
      queryParams.push(filterKeyword);
    }

    // 4. Đưa tham số phân trang vào cuối mảng
    const paginationParams = [...queryParams, limit, offset];

    // 5. Thực thi truy vấn song song
    const [
      [rows], 
      [totalRows]
    ] = await Promise.all([
      pool.query(
        `SELECT s.MaSan, s.TenSan, s.MaLoaiSan, ls.TenLoaiSan, ls.DonGiaThueMacDinh 
         FROM SanTheThao s
         JOIN LoaiSan ls ON s.MaLoaiSan = ls.MaLoaiSan
         ${whereClause} 
         ORDER BY s.MaSan ASC 
         LIMIT ? OFFSET ?`,
        paginationParams
      ),
      pool.query(
        `SELECT COUNT(s.MaSan) as total 
         FROM SanTheThao s
         JOIN LoaiSan ls ON s.MaLoaiSan = ls.MaLoaiSan
         ${whereClause}`,
        queryParams
      )
    ]);

    const totalItems = totalRows[0].total;

    // 6. Trả về kết quả
    return NextResponse.json({ 
      success: true, 
      message: "Lấy danh sách sân thành công", 
      meta: {
        tongSoSan: totalItems,
        trangHienTai: page,
        soSanTrenTrang: limit,
        tongSoTrang: Math.ceil(totalItems / limit)
      },
      data: rows 
    }, { status: 200 });

  } catch (error) {
    console.error("Lỗi API get san-the-thao:", error);
    return NextResponse.json({ 
        success: false, 
        message: "Lỗi Server Nội Bộ", 
        error: error.message 
    }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { maSan, tenSan, maLoaiSan } = body;

    // Kiểm tra trùng mã sân
    const [check] = await pool.query(`SELECT MaSan FROM SanTheThao WHERE MaSan = ?`, [maSan]);
    if (check.length > 0) {
      return NextResponse.json({ success: false, message: "Mã sân đã tồn tại!" }, { status: 400 });
    }

    // Insert dữ liệu
    await pool.query(
      `INSERT INTO SanTheThao (MaSan, TenSan, MaLoaiSan, TrangThaiHoatDong) VALUES (?, ?, ?, 1)`,
      [maSan, tenSan, maLoaiSan]
    );

    return NextResponse.json({ success: true, message: "Thêm sân thành công!" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Lỗi Server", error: error.message }, { status: 500 });
  }
}

// 3. UPDATE (Cập nhật thông tin sân)
export async function PUT(request) {
  try {
    const body = await request.json();
    const { maSan, tenSan, maLoaiSan } = body;

    // Update dữ liệu dựa trên MaSan
    const [result] = await pool.query(
      `UPDATE SanTheThao SET TenSan = ?, MaLoaiSan = ? WHERE MaSan = ?`,
      [tenSan, maLoaiSan, maSan]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ success: false, message: "Không tìm thấy sân để cập nhật!" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Cập nhật thành công!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Lỗi Server", error: error.message }, { status: 500 });
  }
}

// 4. DELETE (Xóa Mềm - Ngừng hoạt động)
export async function DELETE(request) {
  try {
    // Lấy mã sân từ URL parameters (VD: /api/san-the-thao?maSan=SAN01)
    const { searchParams } = new URL(request.url);
    const maSan = searchParams.get('maSan');

    if (!maSan) {
      return NextResponse.json({ success: false, message: "Thiếu tham số Mã Sân!" }, { status: 400 });
    }

    // UPDATE trạng thái thay vì DELETE hoàn toàn
    const [result] = await pool.query(
      `UPDATE SanTheThao SET TrangThaiHoatDong = 0 WHERE MaSan = ?`,
      [maSan]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ success: false, message: "Không tìm thấy sân để xóa!" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Đã chuyển sân vào trạng thái Ngừng hoạt động!" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Lỗi Server", error: error.message }, { status: 500 });
  }
}