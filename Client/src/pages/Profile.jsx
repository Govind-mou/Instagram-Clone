import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_BASE } from '../api';

export default function Profile({ user, setUser }) {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${API_BASE}/users/${user.id}`);
        setProfile(res.data);
        setName(res.data.name || '');
        setBio(res.data.bio || '');
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetch();
  }, [user]);

  const save = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('name', name);
      fd.append('bio', bio);
      if (avatar) fd.append('avatar', avatar);
      const token = localStorage.getItem('token');
      const res = await axios.put(`${API_BASE}/users/me`, fd, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      setProfile(res.data);
      setUser(res.data);
      alert('Profile updated');
      setEditing(false);
    } catch (err) {
      console.error(err);
      alert('Error updating');
    }
  };

  if (!profile) return <div>Loading...</div>;
  return (
    <div>
      <h2>Profile</h2>
      <div className="card">
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <div>
            {profile.avatarUrl ? <img src={`${API_BASE.replace('/api','')}${profile.avatarUrl}`} alt="avatar" style={{width:80, height:80, borderRadius:40, objectFit:'cover'}} /> : <div style={{width:80,height:80, borderRadius:40, background:'#ddd'}} />}
          </div>
          <div>
            <h3>{profile.username}</h3>
            <div className="small">{profile.name}</div>
            <div style={{marginTop:8}}>{profile.bio}</div>
          </div>
        </div>
      </div>

      {editing ? (
        <form onSubmit={save} className="card" style={{marginTop:12}}>
          <div className="form-row">
            <label>Name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} />
          </div>
          <div className="form-row">
            <label>Bio</label>
            <textarea value={bio} onChange={(e)=>setBio(e.target.value)} rows={3} />
          </div>
          <div className="form-row">
            <label>Avatar</label>
            <input type="file" accept="image/*" onChange={(e)=>setAvatar(e.target.files?.[0] || null)} />
          </div>
          <button type="submit">Save</button>
          <button type="button" style={{marginLeft:8, background:'#aaa'}} onClick={()=>setEditing(false)}>Cancel</button>
        </form>
      ) : (
        <div style={{marginTop:12}}>
          <button onClick={()=>setEditing(true)}>Edit Profile</button>
        </div>
      )}
    </div>
  );
}
