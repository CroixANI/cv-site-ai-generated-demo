// TimelineRow.jsx — date stamp + vertical-rule role block
export default function TimelineRow({ date, org, title, description, children }) {
  return (
    <li className="timeline-row">
      <span className="date">[ {date} ]</span>
      <article className="role">
        <h3>{org}</h3>
        <p className="title">{title}</p>
        {description && <p>{description}</p>}
        {children}
      </article>
    </li>
  );
}
