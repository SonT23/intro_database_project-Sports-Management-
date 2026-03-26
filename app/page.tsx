// File: app/page.tsx
'use client';

import { useState, useEffect } from 'react';

interface GiaoDich {
  MaPhieuDat: string;
  TenNguoiDung: string;
  TenSan: string;
  TrangThai: string;
  NgayLapPhieu: string;
}

interface DashboardData {
  tongDoanhThu: number;
  soPhieuHomNay: number;
  tongKhachHang: number;
  giaoDichGanNhat: GiaoDich[];
}

export default function HomeDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch('/api/dashboard');
        const json = await res.json();
        if (json.success) {
          setData(json.data);
        }
      } catch (error) {
        console.error("Lỗi tải dữ liệu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div style={{ padding: '40px', color: '#64748b' }}>Đang đồng bộ dữ liệu hệ thống...</div>;
  if (!data) return <div style={{ padding: '40px', color: '#ef4444' }}>Không thể kết nối đến máy chủ.</div>;

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: '#0f172a' }}>
      
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 8px 0' }}>Tổng Quan Hệ Thống</h1>
        <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Dữ liệu được cập nhật theo thời gian thực từ cơ sở dữ liệu.</p>
      </div>

      {/* KPI CARDS - Thiết kế tối giản, viền tinh tế */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        
        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>Doanh Thu Tháng 3</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{Number(data.tongDoanhThu).toLocaleString('vi-VN')} đ</div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>Phiếu Đặt Hôm Nay</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{data.soPhieuHomNay}</div>
        </div>

        <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>Tổng Khách Hàng</div>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{data.tongKhachHang}</div>
        </div>
      </div>

      {/* BẢNG GIAO DỊCH GẦN NHẤT */}
      <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>Giao Dịch Gần Nhất</h3>
        </div>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', fontSize: '13px', color: '#64748b' }}>
              <th style={{ padding: '16px 24px', fontWeight: '600' }}>Mã Phiếu</th>
              <th style={{ padding: '16px 24px', fontWeight: '600' }}>Khách Hàng</th>
              <th style={{ padding: '16px 24px', fontWeight: '600' }}>Tên Sân</th>
              <th style={{ padding: '16px 24px', fontWeight: '600' }}>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            {data.giaoDichGanNhat.map((row, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '500' }}>{row.MaPhieuDat}</td>
                <td style={{ padding: '16px 24px', fontSize: '14px' }}>{row.TenNguoiDung}</td>
                <td style={{ padding: '16px 24px', fontSize: '14px', color: '#475569' }}>{row.TenSan}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ 
                    fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px',
                    backgroundColor: row.TrangThai === 'Đã thanh toán' ? '#dcfce3' : '#fef3c7',
                    color: row.TrangThai === 'Đã thanh toán' ? '#166534' : '#b45309'
                  }}>
                    {row.TrangThai}
                  </span>
                </td>
              </tr>
            ))}
            {data.giaoDichGanNhat.length === 0 && (
              <tr><td colSpan={4} style={{ padding: '24px', textAlign: 'center', color: '#94a3b8' }}>Chưa có giao dịch nào.</td></tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}