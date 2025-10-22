import { useState } from 'react';

function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Full Name: ${firstName} ${lastName}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.monitor}>
        <h1 style={styles.title}>🖥️ User Form</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            style={styles.input}
            placeholder="John"
          />
          <label style={styles.label}>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            style={styles.input}
            placeholder="Doe"
          />
          <button type="submit" style={styles.button}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: '100vh',
    backgroundColor: '#1a1a1a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Segoe UI, sans-serif',
  },
  monitor: {
    backgroundColor: '#2c2c2e',
    borderRadius: '15px',
    padding: '2rem',
    width: '350px',
    boxShadow: '0 0 20px rgba(0,0,0,0.5)',
    border: '4px solid #444',
    position: 'relative',
  },
  title: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    color: '#ccc',
    marginBottom: '0.3rem',
  },
  input: {
    padding: '0.5rem',
    marginBottom: '1rem',
    borderRadius: '5px',
    border: '1px solid #666',
    backgroundColor: '#1f1f1f',
    color: '#fff',
  },
  button: {
    padding: '0.6rem',
    backgroundColor: '#4caf50',
    border: 'none',
    borderRadius: '5px',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
};

export default App;
