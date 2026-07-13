import React, { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

function BookFacility() {
  const { state } = useLocation();
  const facility = state?.facility;
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [form, setForm] = useState({ date:'', startTime:'', endTime:'', purpose:'' });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/bookings',
        { ...form, facility: facility._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg('Booking successful! Redirecting...');
      setTimeout(() => navigate('/mybookings'), 1500);
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Booking failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Book Facility</h2>
        <div style={styles.facilityInfo}>
          <b>{facility?.name}</b> — {facility?.location} (Capacity: {facility?.capacity})
        </div>
        {msg && <p style={{color: msg.includes('success') ? 'green' : 'red', textAlign:'center'}}>{msg}</p>}
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Date</label>
          <input style={styles.input} name="date" type="date" value={form.date} onChange={handleChange} required />
          <label style={styles.label}>Start Time</label>
          <input style={styles.input} name="startTime" type="time" value={form.startTime} onChange={handleChange} required />
          <label style={styles.label}>End Time</label>
          <input style={styles.input} name="endTime" type="time" value={form.endTime} onChange={handleChange} required />
          <label style={styles.label}>Purpose</label>
          <input style={styles.input} name="purpose" placeholder="Reason for booking"
            value={form.purpose} onChange={handleChange} />
          <button style={styles.btn} type="submit">Confirm Booking</button>
          <button style={styles.backBtn} type="button" onClick={() => navigate('/dashboard')}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container:    { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f0f4f8' },
  card:         { background:'white', padding:40, borderRadius:12, boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:400 },
  title:        { textAlign:'center', color:'#336699', marginBottom:16 },
  facilityInfo: { background:'#f0f4f8', padding:'10px 14px', borderRadius:8, marginBottom:16, fontSize:14 },
  label:        { fontSize:13, color:'#555', display:'block', marginTop:10 },
  input:        { width:'100%', padding:'10px 12px', marginTop:4, borderRadius:8, border:'1px solid #ddd', fontSize:14, boxSizing:'border-box' },
  btn:          { width:'100%', padding:12, background:'#336699', color:'white', border:'none', borderRadius:8, fontSize:15, cursor:'pointer', marginTop:16 },
  backBtn:      { width:'100%', padding:12, background:'#aaa', color:'white', border:'none', borderRadius:8, fontSize:15, cursor:'pointer', marginTop:8 }
};

export default BookFacility;
