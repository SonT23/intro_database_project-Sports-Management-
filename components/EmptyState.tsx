export default function EmptyState({ icon, title, description }: { icon: string, title: string, description: string }) {
  return (
    <tr>
      <td colSpan={10}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', backgroundColor: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', marginBottom: '16px' }}>
            {icon}
          </div>
          <h3 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '15px', fontWeight: '600' }}>{title}</h3>
          <p style={{ margin: 0, color: '#64748b', fontSize: '13px', maxWidth: '300px', lineHeight: '1.5' }}>{description}</p>
        </div>
      </td>
    </tr>
  );
}