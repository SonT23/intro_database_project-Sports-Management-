'use client';

import './globals.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Component NavItem: Đã loại bỏ hoàn toàn Icon, chỉ dùng Text và hiệu ứng mượt mà
  const NavItem = ({ href, label }: { href: string, label: string }) => {
    const isActive = pathname === href;
    return (
      <Link href={href} style={{ 
        display: 'block', 
        padding: '10px 20px', 
        color: isActive ? '#0ea5e9' : '#475569', 
        backgroundColor: isActive ? '#f0f9ff' : 'transparent',
        borderRight: isActive ? '3px solid #0ea5e9' : '3px solid transparent', // Chuyển vạch Active sang bên phải cho tinh tế
        textDecoration: 'none', 
        fontSize: '13px',
        fontWeight: isActive ? '600' : '500',
        transition: 'all 0.15s ease'
      }} 
      onMouseOver={(e) => { if(!isActive) e.currentTarget.style.color = '#0f172a'; }}
      onMouseOut={(e) => { if(!isActive) e.currentTarget.style.color = '#475569'; }}
      >
        {label}
      </Link>
    );
  };

  return (
    <html lang="vi">
      <body style={{ margin: 0, display: 'flex', height: '100vh', backgroundColor: '#f8fafc', fontFamily: '"Inter", sans-serif', color: '#0f172a' }}>
        <Toaster position="bottom-right" />
        {/* SIDEBAR: Nền trắng, thu nhỏ chỉ còn 200px */}
        <aside style={{ 
          width: '200px', 
          backgroundColor: '#ffffff', 
          display: 'flex', 
          flexDirection: 'column',
          borderRight: '1px solid #e2e8f0',
          zIndex: 10
        }}>
          {/* Logo Minimalist */}
          <div style={{ padding: '24px 20px', borderBottom: '1px solid #f1f5f9' }}>
            <h1 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: 0 }}>Sports.</h1>
            <p style={{ fontSize: '11px', color: '#64748b', margin: '2px 0 0' }}>ERP System</p>
          </div>

          {/* Menu Navigation (Không Icon) */}
          <nav style={{ flex: 1, padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ padding: '0 20px 8px', fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Điều hướng</div>
            <NavItem href="/" label="Tổng Quan" />
            <NavItem href="/san-the-thao" label="Cơ Sở Vật Chất" />
            <NavItem href="/dat-san" label="Giao Dịch Đặt Sân" />
            <NavItem href="/khach-hang" label="Khách Hàng" />
            <NavItem href="/nhan-vien" label="Nhân Sự" />
            <NavItem href="/thong-ke" label="Thống Kê" />
          </nav>
        </aside>

        {/* NỘI DUNG CHÍNH (MAIN CONTENT) */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* HEADER: Xóa thanh tìm kiếm, giữ lại User Profile nhỏ gọn */}
          <header style={{ height: '60px', backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 32px', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '13px', fontWeight: '600' }}>Sport</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Quản trị viên</div>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '13px', color: '#0f172a' }}>
                S
              </div>
            </div>
          </header>

          {/* Khu vực chứa nội dung các trang */}
          <section style={{ flex: 1, padding: '32px', overflowY: 'auto', backgroundColor: '#f8fafc' }}>
            {children}
          </section>
        </main>

      </body>
    </html>
  );
}