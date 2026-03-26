'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import TableSkeleton from '@/components/TableSkeleton';
import EmptyState from '@/components/EmptyState';

// Khuôn mẫu dữ liệu cho Bảng danh sách
interface PhieuDat { 
  MaPhieuDat: string; 
  NgayLapPhieu: string; 
  TenKhachHang: string; 
  TenNhanVien: string; 
  TrangThai: string; 
}

interface KhachHangForm { MaNguoiDung: string; TenNguoiDung: string; }
interface SanForm { MaSan: string; TenSan: string; }
interface KhungGioForm { MaKhungGio: string; TenKhungGio: string; }
interface FormDataType {
  khachHang: KhachHangForm[];
  san: SanForm[];
  khungGio: KhungGioForm[];
}
export default function DatSanPage() {
  // STATE DANH SÁCH & LOADING
  const [data, setData] = useState<PhieuDat[]>([]);
  const [loading, setLoading] = useState(true);
  
  // STATE ĐIỀU KHIỂN MODAL
  const [isModalOpen, setIsModalOpen] = useState(false);

  // STATE LƯU TRỮ DỮ LIỆU ĐỔ VÀO DROPDOWN (Từ API form-data)
  const [formData, setFormData] = useState<FormDataType>({ 
    khachHang: [], 
    san: [], 
    khungGio: [] 
  });
  
  // STATE LƯU TRỮ DỮ LIỆU NGƯỜI DÙNG NHẬP (Form Inputs)
  const [formValues, setFormValues] = useState({
    maKhachHang: '', 
    maSan: '', 
    maKhungGio: '', 
    ngaySuDung: '', 
    trangThai: 'Đã cọc' // Mặc định là đã cọc
  });

  // Hàm tải lại danh sách phiếu (dùng khi load trang và sau khi thêm mới thành công)
  const loadDanhSachPhieu = () => {
    fetch('/api/dat-san')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json.data);
        else if (Array.isArray(json)) setData(json); // Fallback
        setLoading(false);
      })
      .catch(err => {
        toast.error("Lỗi trích xuất dữ liệu phiếu đặt!");
        setLoading(false);
      });
  };

  // Lifecycle: Chạy 1 lần khi mở trang
  useEffect(() => {
    loadDanhSachPhieu();
    
    // Fetch dữ liệu mồi cho các Dropdown trong Modal
    fetch('/api/dat-san/form-data')
      .then(res => res.json())
      .then(json => {
        if (json.success) setFormData(json.data);
      });
  }, []);

  // Hàm xử lý nhãn màu sắc cho trạng thái
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'đã thanh toán': 
        return <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', backgroundColor: '#dcfce3', color: '#166534' }}>{status}</span>;
      case 'đã cọc': 
        return <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', backgroundColor: '#fef3c7', color: '#b45309' }}>{status}</span>;
      case 'đã hủy': 
        return <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', backgroundColor: '#fee2e2', color: '#991b1b' }}>{status}</span>;
      default: 
        return <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', backgroundColor: '#f1f5f9', color: '#475569' }}>{status}</span>;
    }
  };

  // XỬ LÝ SUBMIT FORM LÊN SERVER DATABASE
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading('Đang xử lý giao dịch và kiểm tra lịch trống...');

    try {
      const res = await fetch('/api/dat-san', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues)
      });
      const result = await res.json();

      if (result.success) {
        toast.success(result.message, { id: loadingToast });
        setIsModalOpen(false); // Đóng modal ngay lập tức
        
        // Reset form về trạng thái trống để chuẩn bị cho lần nhập sau
        setFormValues({ maKhachHang: '', maSan: '', maKhungGio: '', ngaySuDung: '', trangThai: 'Đã cọc' });
        
        loadDanhSachPhieu(); // Cập nhật lại bảng danh sách ngầm bên dưới
      } else {
        toast.error(result.message, { id: loadingToast }); // Báo lỗi đụng lịch từ Backend
      }
    } catch (error) {
      toast.error('Giao dịch thất bại do lỗi mạng hoặc server!', { id: loadingToast });
    }
  };

  // KHI ĐANG TẢI DỮ LIỆU: Hiển thị bộ khung ảo (Skeleton)
  if (loading) return <TableSkeleton />;

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: '#0f172a', position: 'relative' }}>
      
      {/* --- HEADER --- */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>Giao Dịch Đặt Sân</h1>
        <button 
          onClick={() => setIsModalOpen(true)} 
          style={{ backgroundColor: '#0f172a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '500', cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s' }} 
          onMouseOver={e => e.currentTarget.style.backgroundColor = '#334155'} 
          onMouseOut={e => e.currentTarget.style.backgroundColor = '#0f172a'}
        >
          + Lập Phiếu Đặt
        </button>
      </div>

      {/* --- BẢNG DỮ LIỆU CHÍNH --- */}
      <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
              <th style={{ padding: '16px 24px' }}>Mã Phiếu</th>
              <th style={{ padding: '16px 24px' }}>Ngày Lập</th>
              <th style={{ padding: '16px 24px' }}>Khách Hàng</th>
              <th style={{ padding: '16px 24px' }}>Nhân Viên Lập</th>
              <th style={{ padding: '16px 24px' }}>Trạng Thái</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((phieu, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.15s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>{phieu.MaPhieuDat}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: '#64748b' }}>
                    {new Date(phieu.NgayLapPhieu).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600' }}>{phieu.TenKhachHang}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: '#475569' }}>{phieu.TenNhanVien}</td>
                  <td style={{ padding: '16px 24px' }}>{getStatusBadge(phieu.TrangThai)}</td>
                </tr>
              ))
            ) : (
              <EmptyState icon="📝" title="Chưa có giao dịch đặt sân" description="Hệ thống chưa ghi nhận bất kỳ phiếu đặt sân nào. Hãy tạo phiếu đặt đầu tiên cho khách hàng." />
            )}
          </tbody>
        </table>
      </div>

      {/* --- MODAL LẬP PHIẾU ĐẶT SÂN --- */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, animation: 'fadeIn 0.2s ease-out' }}>
          
          <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '500px', maxWidth: '90%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
            
            {/* Modal Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc' }}>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Khởi tạo Phiếu Đặt Sân</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', fontSize: '20px', color: '#64748b', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e => e.currentTarget.style.color = '#ef4444'} onMouseOut={e => e.currentTarget.style.color = '#64748b'}>×</button>
            </div>

            {/* Modal Body: Form */}
            <form onSubmit={handleSubmitForm} style={{ padding: '24px' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Khách hàng */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Khách Hàng</label>
                  <select required value={formValues.maKhachHang} onChange={e => setFormValues({...formValues, maKhachHang: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                    <option value="">-- Chọn khách hàng --</option>
                    {formData.khachHang.map((kh) => (
                      <option key={kh.MaNguoiDung} value={kh.MaNguoiDung}>{kh.MaNguoiDung} - {kh.TenNguoiDung}</option>
                    ))}
                  </select>
                </div>

                {/* Sân & Khung giờ */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Cơ Sở Vật Chất</label>
                    <select required value={formValues.maSan} onChange={e => setFormValues({...formValues, maSan: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                      <option value="">-- Chọn sân --</option>
                      {formData.san.map((s) => (
                        <option key={s.MaSan} value={s.MaSan}>{s.TenSan}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Khung Giờ</label>
                    <select required value={formValues.maKhungGio} onChange={e => setFormValues({...formValues, maKhungGio: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                      <option value="">-- Chọn ca --</option>
                      {formData.khungGio.map((kg) => (
                        <option key={kg.MaKhungGio} value={kg.MaKhungGio}>{kg.TenKhungGio}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Ngày sử dụng & Trạng thái */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Ngày Sử Dụng</label>
                    <input type="date" required value={formValues.ngaySuDung} onChange={e => setFormValues({...formValues, ngaySuDung: e.target.value})} style={{ width: '89%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none', fontFamily: 'inherit' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Trạng Thái</label>
                    <select required value={formValues.trangThai} onChange={e => setFormValues({...formValues, trangThai: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                      <option value="Đã thanh toán">Đã thanh toán</option>
                      <option value="Đã cọc">Đã cọc</option>
                      <option value="Chưa thanh toán">Chưa thanh toán</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#475569', fontWeight: '600', cursor: 'pointer', fontSize: '13px', transition: 'background-color 0.2s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#f1f5f9'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'white'}>
                  Hủy bỏ
                </button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#0ea5e9', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '13px', boxShadow: '0 2px 4px rgba(14, 165, 233, 0.2)', transition: 'background-color 0.2s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#0284c7'} onMouseOut={e => e.currentTarget.style.backgroundColor = '#0ea5e9'}>
                  Xác nhận lưu
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
      <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}