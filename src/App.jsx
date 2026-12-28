import './index.css';

function App() {
  return (
    <>
      <h1 className="title">Benvenuto in React</h1>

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
    </>
  );
}

export default App;