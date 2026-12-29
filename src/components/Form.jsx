import { useState } from 'react';

export default function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
    });
  }

  return (
    <section className="state-box">
      <h2>Form</h2>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="field-group">
          <label htmlFor="form-name" className="input-label">
            Nome
          </label>
          <input
            id="form-name"
            type="text"
            className="text-input"
            placeholder="Inserisci il nome..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="form-email" className="input-label">
            Email
          </label>
          <input
            id="form-email"
            type="email"
            className="text-input"
            placeholder="Inserisci la mail..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Invia
        </button>
      </form>

      {submittedData && (
        <div className="result-card">
          <h3>Dati inviati</h3>
          <p><strong>Nome:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
        </div>
      )}
    </section>
  );
}