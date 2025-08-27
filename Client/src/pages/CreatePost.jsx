import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreatePost({ user }) {
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Choose an image');
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('caption', caption);
      const token = localStorage.getItem('token');
      const res = await axios.post(`${API_BASE}/posts`, fd, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` }
      });
      alert('Posted!');
      nav('/');
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Error posting');
    }
  };

  return (
    <div style={{maxWidth:580, margin:'0 auto'}}>
      <h2>Create Post</h2>
      <form onSubmit={submit} className="card">
        <div className="form-row">
          <label>Image</label>
          <input type="file" accept="image/*" onChange={(e)=>setFile(e.target.files?.[0] || null)} required />
        </div>
        <div className="form-row">
          <label>Caption</label>
          <textarea value={caption} onChange={(e)=>setCaption(e.target.value)} rows={3} />
        </div>
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
