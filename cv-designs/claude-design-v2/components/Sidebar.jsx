// Sidebar.jsx — fixed-left section nav with [USER_AUTH] header + status block
export default function Sidebar({ sections = [] }) {
  return (
    <aside className="sidebar" aria-label="Section navigation">
      <div className="sidebar-header">
        <p className="auth-tag">[USER_AUTH]</p>
        <p className="id-tag">ID: 779-MARATHON</p>
      </div>
      <nav aria-label="Sections">
        <ul className="sidebar-nav">
          {sections.map(s => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={s.active ? "active" : ""}>{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-status" aria-hidden="true">
        <pre>{`SYSTEM STATUS: OPTIMAL\nENCRYPTION: AES-256\nLOCATION: MARATHON_STN`}</pre>
      </div>
    </aside>
  );
}
