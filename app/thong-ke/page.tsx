'use client';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

// ======================================================================
// 1. ĐỊNH NGHĨA GIAO DIỆN (INTERFACES) THAY THẾ CHO "ANY"
// Đây là bản đồ dữ liệu giúp TypeScript hiểu rõ API trả về cái gì
// ======================================================================

interface KhachVip {
  MaNguoiDung: string;
  TenNguoiDung: string;
  SoDienThoai: string;
  TongTienChiTieu: string | number;
}

interface GioVang {
  TenKhungGio: string;
  ThoiGianBatDau: string;
  ThoiGianKetThuc: string;
  SoLuotDat?: number;
  TongLuotDat?: number;
}

interface SanEAm {
  MaSan: string;
  TenSan: string;
  SoLuotDat?: number;
  TongLuotDat?: number;
}

interface DoanhThuSan {
  TenSan: string;
  TongDoanhThu?: string | number;
  DoanhThu?: string | number;
}

interface KpiNhanVien {
  TenNguoiDung: string;
  SoLuongPhieu?: number;
  SoPhieu?: number;
}

export default function ThongKeDashboard() {
  // ======================================================================
  // 2. KHAI BÁO STATE VỚI TYPE STRICT (KHÔNG DÙNG ANY)
  // ======================================================================
  const [khachVip, setKhachVip] = useState<KhachVip | null>(null);
  const [doanhThuSan, setDoanhThuSan] = useState<DoanhThuSan[]>([]);
  const [sanEAm, setSanEAm] = useState<SanEAm | null>(null);
  const [gioVang, setGioVang] = useState<GioVang | null>(null);
  const [kpiNhanVien, setKpiNhanVien] = useState<KpiNhanVien[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTatCaBaoCao = async () => {
      try {
        const urls = [
          '/api/thong-ke/khach-vip',
          '/api/thong-ke/doanh-thu-san',
          '/api/thong-ke/san-e-am',
          '/api/thong-ke/gio-vang',
          '/api/thong-ke/kpi-nhan-vien'
        ];

        const responses = await Promise.all(urls.map(url => fetch(url)));

        for (let i = 0; i < responses.length; i++) {
          const res = responses[i];
          const contentType = res.headers.get("content-type");
          if (!res.ok || !contentType || !contentType.includes("application/json")) {
            throw new Error(`API ${urls[i]} đang gặp sự cố. Vui lòng kiểm tra lại Backend.`);
          }
        }

        const json = await Promise.all(responses.map(res => res.json()));

        // Trích xuất dữ liệu và ép kiểu an toàn
        setKhachVip(json[0].data[0] || null);
        setDoanhThuSan(json[1].data || []);
        setSanEAm(json[2].data[0] || null);
        setGioVang(json[3].data[0] || null);
        setKpiNhanVien(json[4].data || []);

        setLoading(false);
      } catch (error: unknown) {
        // Xử lý lỗi an toàn trong TypeScript
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error('Lỗi tải báo cáo thống kê!');
        }
        setLoading(false);
      }
    };

    fetchTatCaBaoCao();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', fontFamily: '"Inter", sans-serif', color: '#64748b' }}>
        <h2>⏳ Đang tổng hợp báo cáo dữ liệu lớn (Big Data)...</h2>
        <p>Hệ thống đang trích xuất số liệu từ CSDL, vui lòng đợi trong giây lát.</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: '#0f172a' }}>
      {/* HEADER */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>Báo Cáo Thống Kê & Phân Tích</h1>
        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>Dữ liệu được cập nhật theo thời gian thực từ hệ thống iCREAL ERP</p>
      </div>

      {/* GRID CARDS: HIGHLIGHTS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        
        {/* CARD 1: KHÁCH HÀNG CHI TIÊU NHIỀU NHẤT */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', borderLeft: '4px solid #f59e0b', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', margin: '0 0 12px 0', fontWeight: '600' }}>👑 Khách Hàng VIP Nhất</h3>
          {khachVip ? (
            <>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{khachVip.TenNguoiDung}</div>
              <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>SĐT: {khachVip.SoDienThoai}</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#f59e0b', marginTop: '12px' }}>
                {Number(khachVip.TongTienChiTieu).toLocaleString('vi-VN')} VNĐ
              </div>
            </>
          ) : (
            <div style={{ fontSize: '14px', color: '#94a3b8' }}>Chưa có dữ liệu giao dịch</div>
          )}
        </div>

        {/* CARD 2: KHUNG GIỜ VÀNG */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', borderLeft: '4px solid #10b981', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', margin: '0 0 12px 0', fontWeight: '600' }}>⏳ Khung Giờ Vàng (Kín lịch)</h3>
          {gioVang ? (
            <>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{gioVang.TenKhungGio || 'Ca Tối'}</div>
              <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>
                {gioVang.ThoiGianBatDau} - {gioVang.ThoiGianKetThuc}
              </div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#10b981', marginTop: '12px' }}>
                🔥 Tổng số lượt đặt: {gioVang.SoLuotDat || gioVang.TongLuotDat}
              </div>
            </>
          ) : (
            <div style={{ fontSize: '14px', color: '#94a3b8' }}>Chưa đủ dữ liệu phân tích</div>
          )}
        </div>

        {/* CARD 3: SÂN THỂ THAO Ế ẨM NHẤT */}
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', borderLeft: '4px solid #ef4444', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#64748b', margin: '0 0 12px 0', fontWeight: '600' }}>⚠️ Cơ Sở Vật Chất Ít Khách Nhất</h3>
          {sanEAm ? (
            <>
              <div style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a' }}>{sanEAm.TenSan}</div>
              <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px' }}>Mã Sân: {sanEAm.MaSan}</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ef4444', marginTop: '12px' }}>
                ❄️ Chỉ có: {sanEAm.SoLuotDat || sanEAm.TongLuotDat || 0} lượt đặt
              </div>
            </>
          ) : (
            <div style={{ fontSize: '14px', color: '#94a3b8' }}>Mọi sân đều có khách đều đặn</div>
          )}
        </div>
      </div>

      {/* TABLES SECTION: DOANH THU & KPI */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* BẢNG 1: DOANH THU THEO SÂN */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
            <h2 style={{ fontSize: '15px', fontWeight: '700', margin: 0, color: '#0f172a' }}>📈 Xếp Hạng Doanh Thu Các Sân</h2>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 20px' }}>Tên Sân Thể Thao</th>
                <th style={{ padding: '12px 20px', textAlign: 'right' }}>Tổng Doanh Thu</th>
              </tr>
            </thead>
            <tbody>
              {doanhThuSan.length > 0 ? doanhThuSan.map((san, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 20px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>{san.TenSan}</td>
                  <td style={{ padding: '12px 20px', fontSize: '14px', fontWeight: 'bold', color: '#0ea5e9', textAlign: 'right' }}>
                    {Number(san.TongDoanhThu || san.DoanhThu).toLocaleString('vi-VN')} đ
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={2} style={{ padding: '20px', textAlign: 'center', fontSize: '13px', color: '#94a3b8' }}>Chưa có giao dịch phát sinh</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* BẢNG 2: KPI NHÂN VIÊN */}
        <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
            <h2 style={{ fontSize: '15px', fontWeight: '700', margin: 0, color: '#0f172a' }}>🧑‍💼 Hiệu Suất Lập Phiếu (KPI Nhân Viên)</h2>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 20px' }}>Nhân Viên Lập Phiếu</th>
                <th style={{ padding: '12px 20px', textAlign: 'center' }}>Số Hợp Đồng / Phiếu</th>
              </tr>
            </thead>
            <tbody>
              {kpiNhanVien.length > 0 ? kpiNhanVien.map((nv, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 20px', fontSize: '13px', fontWeight: '600', color: '#334155' }}>{nv.TenNguoiDung}</td>
                  <td style={{ padding: '12px 20px', fontSize: '14px', fontWeight: 'bold', color: '#10b981', textAlign: 'center' }}>
                    {nv.SoLuongPhieu || nv.SoPhieu || 0} Phiếu
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={2} style={{ padding: '20px', textAlign: 'center', fontSize: '13px', color: '#94a3b8' }}>Chưa có đánh giá KPI</td></tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}