export const InfoSection = ({ title, items }) => (
  <section className="about-history-group">
    <h3>{title}</h3>
    <ul>
      {items.map((item) => (
        <li key={item.role}>
          <strong>{item.role}</strong>
          {item.details && <p>{item.details}</p>}
          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer">View certificate</a>
          )}
        </li>
      ))}
    </ul>
  </section>
);
