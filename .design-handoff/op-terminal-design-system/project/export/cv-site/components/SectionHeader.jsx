// SectionHeader.jsx — "01 // ABOUT" + 64×4 lime accent bar
export default function SectionHeader({ num, title }) {
  return (
    <header className="section-header">
      <h2>{num} // {title}</h2>
      <span className="accent-bar" aria-hidden="true" />
    </header>
  );
}
