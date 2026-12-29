export default function List({ children }) {
  return <ul className="name-list">{children}</ul>;
}

List.Item = function ListItem({ children }) {
  return <li>{children}</li>;
};