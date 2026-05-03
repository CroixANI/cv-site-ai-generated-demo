// TopNav.jsx — fixed top bar with wordmark + DECRYPT/ARCHIVE links
export default function TopNav() {
  return (
    <header className="topnav" role="banner">
      <a href="#hero" className="wordmark">[OP_TERMINAL_V.04]</a>
      <nav aria-label="Primary">
        <ul className="topnav-links">
          <li><a href="#exp">DECRYPT</a></li>
          <li><a href="#projects">ARCHIVE</a></li>
        </ul>
      </nav>
    </header>
  );
}
