export default function List(props) {
  return (
    <ul className="name-list">
      {props.items.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}