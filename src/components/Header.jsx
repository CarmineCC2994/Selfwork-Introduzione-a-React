export default function Header(props) {
  return (
    <header className="site-header">
      <h1 className="header-title">{props.title}</h1>
    </header>
  );
}