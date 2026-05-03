// HighlightCallout.jsx — selling-point block in accent-B (highlight) color
export default function HighlightCallout({ tag = "HIGHLIGHT", children }) {
  return (
    <aside className="highlight" role="note">
      <span className="tag">[ {tag} ]</span>
      <p>{children}</p>
    </aside>
  );
}
