import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Account() {
  const { user, login, register, logout } = useAuth();
  const [tab, setTab] = useState('login');

  return (
    <section className="container account-page">
      <h1>Account</h1>
      <div className="tabs">
        <button onClick={() => setTab('login')} className={tab === 'login' ? 'active' : ''}>Login</button>
        <button onClick={() => setTab('register')} className={tab === 'register' ? 'active' : ''}>Register</button>
        <button onClick={() => setTab('password')} className={tab === 'password' ? 'active' : ''}>Change password</button>
      </div>

      {user && (
        <div className="account-info">
          <p>Signed in as {user.email}</p>
          <button onClick={logout}>Sign out</button>
        </div>
      )}

      {tab === 'login' && !user && <LoginForm onLogin={login} />}
      {tab === 'register' && !user && <RegisterForm onRegister={register} />}
      {tab === 'password' && <ChangePasswordForm />}
    </section>
  );
}

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form onSubmit={(e) => { e.preventDefault(); onLogin(email, password); }} className="account-form">
      <label>
        Email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}

function RegisterForm({ onRegister }) {
  const [data, setData] = useState({ firstName: '', lastName: '', email: '', password: '' });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onRegister(data); }} className="account-form">
      <label>
        First name
        <input required value={data.firstName} onChange={(e) => setData({ ...data, firstName: e.target.value })} />
      </label>
      <label>
        Last name
        <input value={data.lastName} onChange={(e) => setData({ ...data, lastName: e.target.value })} />
      </label>
      <label>
        Email
        <input type="email" required value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
      </label>
      <label>
        Password
        <input type="password" required value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
      </label>
      <button type="submit">Create account</button>
    </form>
  );
}

function ChangePasswordForm() {
  const [email, setEmail] = useState('');

  return (
    <form onSubmit={(e) => e.preventDefault()} className="account-form">
      <label>
        Email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
}
