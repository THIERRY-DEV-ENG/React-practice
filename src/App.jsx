import { useState } from 'react';
import './App.css';

function RegistrationForm() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });

  const [submittedUser, setSubmittedUser] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault(); 

    if (!form.fullName || !form.email || !form.password) {
      alert('Please fill all fields.');
      return;
    }

    setSubmittedUser(form);
    setForm({
      fullName: '',
      email: '',
      password: '',
    });
  }

  return (
    <div className="app">
      <h1>React Registration Form</h1>

      <form className="card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Register</button>
      </form>

      {submittedUser && (
        <div className="card preview">
          <h2>Last registered user</h2>
          <p>
            <strong>Name:</strong> {submittedUser.fullName}
          </p>
          <p>
            <strong>Email:</strong> {submittedUser.email}
          </p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return <RegistrationForm />;
}
