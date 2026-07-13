import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Campus Facility Booking</h2>
        <h3 style={styles.subtitle}>Register</h3>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input style={styles.input} name="name" placeholder="Full Name"
            value={form.name} onChange={handleChange} required />
          <input style={styles.input} name="email" type="email" placeholder="Email"
            value={form.email} onChange={handleChange} required />
          <input style={styles.input} name="password" type="password" placeholder="Password"
            value={form.password} onChange={handleChange} required />
          <select style={styles.input} name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
          <button style={styles.btn} type="submit">Register</button>
        </form>
        <p style={{textAlign:'center',marginTop:12}}>
          Have account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f0f4f8' },
  card:      { background:'white', padding:40, borderRadius:12, boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:360 },
  title:     { textAlign:'center', color:'#336699', marginBottom:4 },
  subtitle:  { textAlign:'center', color:'#555', marginBottom:20, fontWeight:'normal' },
  input:     { width:'100%', padding:'10px 12px', margin:'8px 0', borderRadius:8, border:'1px solid #ddd', fontSize:14, boxSizing:'border-box' },
  btn:       { width:'100%', padding:12, background:'#336699', color:'white', border:'none', borderRadius:8, fontSize:15, cursor:'pointer', marginTop:8 },
  error:     { color:'red', textAlign:'center', marginBottom:8 }
};

export default Register;
