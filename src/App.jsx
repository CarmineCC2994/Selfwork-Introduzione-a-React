import Navbar from './components/Navbar.jsx';
import Header from './components/Header.jsx';
import List from './components/List.jsx';
import Counter from './components/Counter.jsx';
import Form from './components/Form.jsx';
import LoadingData from './components/LoadingData.jsx';
import './index.css';

export default function App() {
  const names = ['Marco', 'Giulia', 'Luca', 'Elena'];

  return (
    <>
      <Navbar />
      <Header title="Benvenuto in React" />

      <main className="content">
        <h2 className="title">Selfwork Gestione Side-effect</h2>

        <div className="field-group">
          <label htmlFor="username" className="input-label">
            Nome utente
          </label>
          <input
            id="username"
            type="text"
            className="text-input"
            placeholder="Scrivi il tuo nome..."
          />
        </div>

        <List>
          {names.map((name, index) => (
            <List.Item key={index}>{name}</List.Item>
          ))}
        </List>

        <Counter />
        <Form />
        <LoadingData />
      </main>
    </>
  );
}