import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }) {
  const [mode, setMode] = useState('login'); // or 'register'
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const onChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (mode === 'login') {
        const res = await axios.post(`${API_BASE}/auth/login`, {
          emailOrUsername: form.emailOrUsername,
          password: form.password
        });
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
        nav('/');
      } else {
        // register
        const res = await axios.post(`${API_BASE}/auth/register`, {
          username: form.username,
          email: form.email,
          password: form.password,
          name: form.name
        });
        localStorage.setItem('token', res.data.token);
        setUser(res.data.user);
        nav('/');
      }
    } catch (err) {
      alert(err?.response?.data?.message || 'You are on the way');
    }
  };

  return (
    <div className="container">
      <div className="card" style={{maxWidth:420, margin:'20px auto'}}>
        <h2 className="center">{mode === 'login' ? 'Login' : 'Register'}</h2>
        <form onSubmit={submit}>
          {mode === 'register' && (
            <>
              <div className="form-row">
                <label>Username</label>
                <input name="username" onChange={onChange} required />
              </div>
              <div className="form-row">
                <label>Name</label>
                <input name="name" onChange={onChange} />
              </div>
              <div className="form-row">
                <label>Email</label>
                <input name="email" type="email" onChange={onChange} required />
              </div>
            </>
          )}
          {mode === 'login' && (
            <div className="form-row">
              <label>Email or Username</label>
              <input name="emailOrUsername" onChange={onChange} required />
            </div>
          )}
          <div className="form-row">
            <label>Password</label>
            <input name="password" type="password" onChange={onChange} required />
          </div>
          <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
        </form>
        <div className="small center" style={{marginTop:10}}>
          {mode === 'login' ? (
            <span>Don't have an account? <button onClick={() => setMode('register')}>Register</button></span>
          ) : (
            <span>Have an account? <button onClick={() => setMode('login')}>Login</button></span>
          )}
        </div>
      </div>
    </div>
  );
}













