// StatTile.jsx — hero metric tile (value + SNAKE_label)
export default function StatTile({ value, label }) {
  return (
    <li className="stat-tile">
      <span className="v">{value}</span>
      <span className="l">{label}</span>
    </li>
  );
}
