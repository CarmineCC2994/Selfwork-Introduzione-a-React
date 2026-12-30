import { useState } from 'react';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export default function LoadingData() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleLoadUsers() {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(USERS_URL);
      if (!response.ok) {
        throw new Error(`Errore HTTP: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message || 'Impossibile caricare gli utenti.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="state-box">
      <h2>Utenti da API</h2>

      <button
        type="button"
        onClick={handleLoadUsers}
        disabled={isLoading}
        className="btn btn-primary"
      >
        {isLoading ? 'Caricamento...' : 'Carica utenti'}
      </button>

      {error && <p className="error-text">{error}</p>}

      {users.length > 0 && (
        <ul className="users-list">
          {users.map((user) => (
            <li key={user.id} className="user-card">
              <strong>{user.name}</strong>
              <span>{user.email}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}