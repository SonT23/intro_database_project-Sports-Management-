'use client';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import TableSkeleton from '@/components/TableSkeleton';
import EmptyState from '@/components/EmptyState';

interface SanTheThao { 
  MaSan: string; TenSan: string; TenLoaiSan: string; 
  MaLoaiSan: string; DonGiaThueMacDinh: number; 
}

export default function SanTheThaoPage() {
  const [data, setData] = useState<SanTheThao[]>([]);
  const [loading, setLoading] = useState(true);

  // STATE ĐIỀU KHIỂN MODAL "2 TRONG 1"
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'ADD' | 'EDIT'>('ADD');
  
  // Khởi tạo Form rỗng
  const defaultForm = { maSan: '', tenSan: '', maLoaiSan: 'LS01' };
  const [formData, setFormData] = useState(defaultForm);

  const loadData = () => {
    fetch('/api/san-the-thao')
      .then(res => res.json())
      .then(json => {
        if (json.data) setData(json.data);
        else if (Array.isArray(json)) setData(json);
        setLoading(false);
      })
      .catch(() => { toast.error("Lỗi mất kết nối với máy chủ!"); setLoading(false); });
  };

  useEffect(() => { loadData(); }, []);

  // MỞ MODAL THÊM MỚI
  const handleOpenAdd = () => {
    setModalMode('ADD');
    setFormData(defaultForm);
    setIsModalOpen(true);
  };

  // MỞ MODAL CẬP NHẬT
  const handleOpenEdit = (san: SanTheThao) => {
    setModalMode('EDIT');
    setFormData({ maSan: san.MaSan, tenSan: san.TenSan, maLoaiSan: san.MaLoaiSan });
    setIsModalOpen(true);
  };

  // XỬ LÝ SUBMIT CHUNG (POST HOẶC PUT)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading(modalMode === 'ADD' ? 'Đang tạo cơ sở vật chất...' : 'Đang cập nhật...');
    const apiMethod = modalMode === 'ADD' ? 'POST' : 'PUT';

    try {
      const res = await fetch('/api/san-the-thao', {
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

  // XÓA MỀM (NGỪNG HOẠT ĐỘNG)
  const handleDelete = async (maSan: string, tenSan: string) => {
    if (!window.confirm(`CẢNH BÁO: Bạn có chắc chắn muốn NGỪNG HOẠT ĐỘNG sân [${tenSan}] không?`)) return; 
    const loadingToast = toast.loading('Đang xử lý...');
    try {
      const res = await fetch(`/api/san-the-thao?maSan=${maSan}`, { method: 'DELETE' });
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
        <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>Cơ Sở Vật Chất</h1>
        {/* Nút Thêm Mới nay đã có linh hồn */}
        <button onClick={handleOpenAdd} style={{ backgroundColor: '#0f172a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '500', cursor: 'pointer', fontSize: '13px' }}>
          + Thêm Sân Mới
        </button>
      </div>

      {/* BẢNG DỮ LIỆU */}
      <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc', fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>
              <th style={{ padding: '16px 24px' }}>Mã Sân</th>
              <th style={{ padding: '16px 24px' }}>Tên Sân</th>
              <th style={{ padding: '16px 24px' }}>Loại Sân</th>
              <th style={{ padding: '16px 24px' }}>Đơn Giá Cố Định</th>
              <th style={{ padding: '16px 24px', textAlign: 'center' }}>Thao Tác</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((san, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#475569' }}>{san.MaSan}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600' }}>{san.TenSan}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: '#64748b' }}>{san.TenLoaiSan}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 'bold', color: '#0ea5e9' }}>{Number(san.DonGiaThueMacDinh).toLocaleString('vi-VN')} đ</td>
                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <button onClick={() => handleOpenEdit(san)} style={{ background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', marginRight: '8px' }}>Sửa</button>
                    <button onClick={() => handleDelete(san.MaSan, san.TenSan)} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Ngừng HĐ</button>
                  </td>
                </tr>
              ))
            ) : (
              <EmptyState icon="🏟️" title="Chưa có cơ sở vật chất nào" description="Hiện tại hệ thống chưa ghi nhận sân thể thao nào hoạt động." />
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL 2 TRONG 1: THÊM & SỬA */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', width: '400px', maxWidth: '90%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc' }}>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>
                {modalMode === 'ADD' ? 'Khởi tạo Sân Mới' : 'Cập nhật Sân Thể Thao'}
              </h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', border: 'none', fontSize: '20px', color: '#64748b', cursor: 'pointer' }}>×</button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                
                {/* MÃ SÂN: Mở khi Thêm, Khóa khi Sửa */}
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Mã Sân (VD: SAN06)</label>
                  <input type="text" required disabled={modalMode === 'EDIT'} value={formData.maSan} onChange={e => setFormData({...formData, maSan: e.target.value})} style={{ width: '93%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none', backgroundColor: modalMode === 'EDIT' ? '#f1f5f9' : 'white' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Tên Sân</label>
                  <input type="text" required value={formData.tenSan} onChange={e => setFormData({...formData, tenSan: e.target.value})} style={{ width: '93%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Loại Sân</label>
                  <select required value={formData.maLoaiSan} onChange={e => setFormData({...formData, maLoaiSan: e.target.value})} style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', outline: 'none' }}>
                    <option value="LS01">LS01 - Sân Bóng Đá 5 Người</option>
                    <option value="LS02">LS02 - Sân Bóng Đá 7 Người</option>
                    <option value="LS03">LS03 - Sân Cầu Lông</option>
                    <option value="LS04">LS04 - Sân Tennis</option>
                  </select>
                </div>

              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: 'white', color: '#475569', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>Hủy</button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', border: 'none', backgroundColor: '#0ea5e9', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
                  {modalMode === 'ADD' ? 'Tạo Sân Mới' : 'Lưu Thay Đổi'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}