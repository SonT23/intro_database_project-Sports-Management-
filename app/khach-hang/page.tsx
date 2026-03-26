'use client';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import TableSkeleton from '@/components/TableSkeleton';
import EmptyState from '@/components/EmptyState';

interface KhachHang { 
  MaNguoiDung: string; TenNguoiDung: string; SoDienThoai: string; 
  LoaiKhach: string; DiemTichLuy: number; TrangThaiHoatDong: number; 
}

export default function KhachHangPage() {
  const [data, setData] = useState<KhachHang[]>([]);
  const [loading, setLoading] = useState(true);

  // STATE ĐIỀU KHIỂN MODAL "2 TRONG 1" (THÊM & SỬA)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'ADD' | 'EDIT'>('ADD');
  
  // Khởi tạo Form rỗng
  const defaultForm = { maNguoiDung: '', tenNguoiDung: '', soDienThoai: '', loaiKhach: 'Vãng lai', diemTichLuy: 0 };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = () => {
    fetch('/api/khach-hang').then(res => res.json()).then(json => {
      if (json.success) setData(json.data);
      setLoading(false);
    });
  };

  useEffect(() => { loadData(); }, []);

  // HÀM MỞ MODAL THÊM MỚI
  const handleOpenAdd = () => {
    setModalMode('ADD');
    setFormData(defaultForm); // Làm sạch form
    setIsModalOpen(true);
  };

  // HÀM MỞ MODAL CẬP NHẬT
  const handleOpenEdit = (kh: KhachHang) => {
    setModalMode('EDIT');
    setFormData({ 
      maNguoiDung: kh.MaNguoiDung, tenNguoiDung: kh.TenNguoiDung, 
      soDienThoai: kh.SoDienThoai, loaiKhach: kh.LoaiKhach, diemTichLuy: kh.DiemTichLuy 
    });
    setIsModalOpen(true);
  };

  // HÀM SUBMIT XỬ LÝ CHUNG CHO CẢ THÊM VÀ SỬA
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading(modalMode === 'ADD' ? 'Đang tạo mới...' : 'Đang cập nhật...');
    
    // Động thái chọn Phương thức (Method) dựa trên Mode
    const apiMethod = modalMode === 'ADD' ? 'POST' : 'PUT';

    try {
      const res = await fetch('/api/khach-hang', { 
        method: apiMethod, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(formData) 
      });
      const result = await res.json();

      if (result.success) { 
        toast.success(result.message, { id: loadingToast }); 
        setIsModalOpen(false); 
        loadData(); 
      } else { 
        toast.error(result.message, { id: loadingToast }); 
      }
    } catch (error) { toast.error('Lỗi mạng!', { id: loadingToast }); }
  };

  // HÀM KHÓA/MỞ KHÓA (Giữ nguyên)
  const handleToggleStatus = async (maKH: string, tenKH: string, trangThaiHienTai: number) => {
    const trangThaiMoi = trangThaiHienTai === 1 ? 0 : 1;
    if (!window.confirm(`Bạn có chắc muốn ${trangThaiMoi === 0 ? "KHÓA" : "MỞ KHÓA"} tài khoản [${tenKH}]?`)) return;
    const loadingToast = toast.loading('Đang xử lý...');
    try {
      const res = await fetch('/api/khach-hang', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ maNguoiDung: maKH, trangThaiMoi }) });
      const result = await res.json();
      if (result.success) { toast.success(result.message, { id: loadingToast }); loadData(); } 
      else { toast.error(result.message, { id: loadingToast }); }
    } catch (error) { toast.error('Lỗi mạng!', { id: loadingToast }); }
  };

  if (loading) return <TableSkeleton />;

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: '#0f172a' }}>
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>Quản Lý Khách Hàng</h1>
        <button onClick={handleOpenAdd} style={{ backgroundColor: '#0f172a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '500', cursor: 'pointer', fontSize: '13px' }}>
          + Thêm Khách Hàng
        </button>
      </div>

      {/* BẢNG DỮ LIỆU */}
      <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
              <th style={{ padding: '16px 24px' }}>Khách Hàng</th>
              <th style={{ padding: '16px 24px' }}>Liên Hệ</th>
              <th style={{ padding: '16px 24px' }}>Hạng & Điểm</th>
              <th style={{ padding: '16px 24px' }}>Trạng Thái</th>
              <th style={{ padding: '16px 24px', textAlign: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((kh, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', opacity: kh.TrangThaiHoatDong === 0 ? 0.6 : 1 }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: kh.TrangThaiHoatDong === 0 ? '#94a3b8' : '#0f172a' }}>{kh.TenNguoiDung}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{kh.MaNguoiDung}</div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: '#475569' }}>{kh.SoDienThoai}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '600', color: '#4338ca' }}>{kh.LoaiKhach}</div>
                    <div style={{ fontSize: '12px', color: '#0ea5e9', fontWeight: 'bold' }}>{kh.DiemTichLuy} điểm</div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    {kh.TrangThaiHoatDong === 1 
                      ? <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#dcfce3', color: '#166534' }}>Hoạt động</span>
                      : <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#fee2e2', color: '#991b1b' }}>Bị khóa</span>
                    }
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <button onClick={() => handleOpenEdit(kh)} style={{ background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', marginRight: '8px' }}>Sửa</button>
                    {kh.TrangThaiHoatDong === 1 ? (
                      <button onClick={() => handleToggleStatus(kh.MaNguoiDung, kh.TenNguoiDung, kh.TrangThaiHoatDong)} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Khóa</button>
                    ) : (
                      <button onClick={() => handleToggleStatus(kh.MaNguoiDung, kh.TenNguoiDung, kh.TrangThaiHoatDong)} style={{ background: '#10b981', border: '1px solid #10b981', color: 'white', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Mở Khóa</button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <EmptyState icon="💎" title="Chưa có dữ liệu" description="Hệ thống CRM chưa ghi nhận dữ liệu người dùng." />
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL 2 TRONG 1: THÊM & SỬA */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '450px', maxWidth: '90%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc' }}>
              {/* Tiêu đề Modal thay đổi linh hoạt */}
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>
                {modalMode === 'ADD' ? 'Thêm Khách Hàng Mới' : 'Cập Nhật Hồ Sơ'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', fontSize: '20px', color: '#64748b', cursor: 'pointer' }}>×</button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* Chỉ hiện Mã KH khi đang ở chế độ Sửa */}
                {modalMode === 'EDIT' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Mã Hệ Thống</label>
                    <input type="text" value={formData.maNguoiDung} disabled style={{ width: '95%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', backgroundColor: '#f1f5f9', color: '#94a3b8', outline: 'none' }} />
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Họ và Tên</label>
                    <input type="text" required value={formData.tenNguoiDung} onChange={e => setFormData({...formData, tenNguoiDung: e.target.value})} style={{ width: '85%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Số Điện Thoại</label>
                    <input type="text" required value={formData.soDienThoai} onChange={e => setFormData({...formData, soDienThoai: e.target.value})} style={{ width: '90%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Hạng Thành Viên</label>
                    <select required value={formData.loaiKhach} onChange={e => setFormData({...formData, loaiKhach: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                      <option value="Vãng lai">Vãng lai</option>
                      <option value="Thành viên">Thành viên</option>
                      <option value="VIP">VIP</option>
                    </select>
                  </div>
                  {/* Nếu thêm mới, không cho nhập điểm. Nếu sửa thì cho nhập. */}
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Điểm Tích Lũy</label>
                    <input type="number" required disabled={modalMode === 'ADD'} value={formData.diemTichLuy} onChange={e => setFormData({...formData, diemTichLuy: parseInt(e.target.value) || 0})} style={{ width: '90%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none', backgroundColor: modalMode === 'ADD' ? '#f1f5f9' : 'white' }} />
                  </div>
                </div>

              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#475569', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>Hủy</button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#0ea5e9', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
                  {modalMode === 'ADD' ? 'Lưu Khách Hàng' : 'Lưu Thay Đổi'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}