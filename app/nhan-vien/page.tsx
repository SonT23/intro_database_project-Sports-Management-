'use client';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import TableSkeleton from '@/components/TableSkeleton';
import EmptyState from '@/components/EmptyState';

// Đã đổi VaiTro thành ChucVu
interface NhanVien { 
  MaNguoiDung: string; TenNguoiDung: string; SoDienThoai: string; 
  ChucVu: string; TrangThaiHoatDong: number; 
}

export default function NhanVienPage() {
  const [data, setData] = useState<NhanVien[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'ADD' | 'EDIT'>('ADD');
  
  // Đã đổi vaiTro thành chucVu
  const defaultForm = { maNguoiDung: '', tenNguoiDung: '', soDienThoai: '', chucVu: 'Lễ tân' };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = () => {
    fetch('/api/nhan-vien').then(res => res.json()).then(json => {
      if (json.success) setData(json.data);
      setLoading(false);
    });
  };

  useEffect(() => { loadData(); }, []);

  const handleOpenAdd = () => {
    setModalMode('ADD');
    setFormData(defaultForm);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (nv: NhanVien) => {
    setModalMode('EDIT');
    setFormData({ maNguoiDung: nv.MaNguoiDung, tenNguoiDung: nv.TenNguoiDung, soDienThoai: nv.SoDienThoai, chucVu: nv.ChucVu });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading(modalMode === 'ADD' ? 'Đang tạo hồ sơ...' : 'Đang cập nhật hồ sơ...');
    const apiMethod = modalMode === 'ADD' ? 'POST' : 'PUT';

    try {
      const res = await fetch('/api/nhan-vien', { 
        method: apiMethod, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) 
      });
      const result = await res.json();
      if (result.success) { toast.success(result.message, { id: loadingToast }); setIsModalOpen(false); loadData(); } 
      else { toast.error(result.message, { id: loadingToast }); }
    } catch (error) { toast.error('Lỗi mạng!', { id: loadingToast }); }
  };

  const handleToggleStatus = async (maNV: string, tenNV: string, trangThaiHienTai: number) => {
    const trangThaiMoi = trangThaiHienTai === 1 ? 0 : 1;
    if (!window.confirm(`Bạn có chắc muốn ${trangThaiMoi === 0 ? "ĐÌNH CHỈ" : "KHÔI PHỤC"} tài khoản làm việc của [${tenNV}]?`)) return;
    
    const loadingToast = toast.loading('Đang xử lý...');
    try {
      const res = await fetch('/api/nhan-vien', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ maNguoiDung: maNV, trangThaiMoi }) });
      const result = await res.json();
      if (result.success) { toast.success(result.message, { id: loadingToast }); loadData(); } 
      else { toast.error(result.message, { id: loadingToast }); }
    } catch (error) { toast.error('Lỗi mạng kết nối!', { id: loadingToast }); }
  };

  if (loading) return <TableSkeleton />;

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', color: '#0f172a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>Quản Lý Nhân Sự</h1>
        <button onClick={handleOpenAdd} style={{ backgroundColor: '#0f172a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '500', cursor: 'pointer', fontSize: '13px' }}>+ Thêm Nhân Viên</button>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
              <th style={{ padding: '16px 24px' }}>Nhân Viên</th>
              <th style={{ padding: '16px 24px' }}>Liên Hệ</th>
              <th style={{ padding: '16px 24px' }}>Chức Vụ</th>
              <th style={{ padding: '16px 24px' }}>Trạng Thái</th>
              <th style={{ padding: '16px 24px', textAlign: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((nv, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', opacity: nv.TrangThaiHoatDong === 0 ? 0.6 : 1 }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: nv.TrangThaiHoatDong === 0 ? '#94a3b8' : '#0f172a' }}>{nv.TenNguoiDung}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{nv.MaNguoiDung}</div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: '#475569' }}>{nv.SoDienThoai}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: nv.ChucVu === 'Quản lý' ? '#fef3c7' : '#f1f5f9', color: nv.ChucVu === 'Quản lý' ? '#b45309' : '#475569' }}>{nv.ChucVu}</span>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    {nv.TrangThaiHoatDong === 1 
                      ? <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#dcfce3', color: '#166534' }}>Đang làm việc</span>
                      : <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: '#fee2e2', color: '#991b1b' }}>Đã nghỉ / Đình chỉ</span>
                    }
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <button onClick={() => handleOpenEdit(nv)} style={{ background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', marginRight: '8px' }}>Sửa</button>
                    {nv.TrangThaiHoatDong === 1 ? (
                      <button onClick={() => handleToggleStatus(nv.MaNguoiDung, nv.TenNguoiDung, nv.TrangThaiHoatDong)} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Đình Chỉ</button>
                    ) : (
                      <button onClick={() => handleToggleStatus(nv.MaNguoiDung, nv.TenNguoiDung, nv.TrangThaiHoatDong)} style={{ background: '#10b981', border: '1px solid #10b981', color: 'white', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Khôi Phục</button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <EmptyState icon="🧑‍💼" title="Chưa có dữ liệu nhân sự" description="Hệ thống chưa ghi nhận thông tin nhân viên nào." />
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '450px', maxWidth: '90%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc' }}>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>{modalMode === 'ADD' ? 'Thêm Nhân Viên Mới' : 'Cập Nhật Hồ Sơ Nhân Sự'}</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', fontSize: '20px', color: '#64748b', cursor: 'pointer' }}>×</button>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {modalMode === 'EDIT' && (
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Mã Nhân Viên</label>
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
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Chức Vụ</label>
                  <select required value={formData.chucVu} onChange={e => setFormData({...formData, chucVu: e.target.value})} style={{ width: '102%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                    <option value="Lễ tân">Lễ tân</option>
                    <option value="Quản lý">Quản lý</option>
                    <option value="Kế toán">Kế toán</option>
                    <option value="Bảo vệ">Bảo vệ</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#475569', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>Hủy</button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#0ea5e9', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>{modalMode === 'ADD' ? 'Lưu Nhân Viên' : 'Lưu Thay Đổi'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}