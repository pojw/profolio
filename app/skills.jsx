export default function Skills({ items }) {
  if (!items?.length) return null;

  return (
    <ul className="skills" aria-label="Skills">
      {items.map((skill) => <li key={skill}>{skill}</li>)}
    </ul>
  );
}
