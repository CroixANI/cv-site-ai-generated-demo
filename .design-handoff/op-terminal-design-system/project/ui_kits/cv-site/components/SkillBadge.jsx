// SkillBadge.jsx — bracketed mono badge with hover-flip
export default function SkillBadge({ children }) {
  return <li className="skill">[ {children} ]</li>;
}
