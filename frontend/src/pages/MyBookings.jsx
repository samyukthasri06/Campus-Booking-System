import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/bookings',
      { headers: { Authorization: `Bearer ${token}` } }
    ).then(res => setBookings(res.data))
     .catch(err => console.error(err));
  }, []);

  const cancel = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/bookings/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings(bookings.filter(b => b._id !== id));
    } catch (err) { console.error(err); }
  };

  const statusColor = { pending:'orange', approved:'green', rejected:'red', cancelled:'gray' };

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <h2 style={{margin:0, color:'white'}}>My Bookings</h2>
        <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>Back to Dashboard</button>
      </div>
      <div style={styles.content}>
        {bookings.length === 0 && <p style={{color:'#888'}}>No bookings yet. Go book a facility!</p>}
        {bookings.map(b => (
          <div key={b._id} style={styles.card}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <h3 style={{color:'#336699', margin:0}}>{b.facility?.name}</h3>
              <span style={{color: statusColor[b.status], fontWeight:'bold', textTransform:'capitalize'}}>
                {b.status}
              </span>
            </div>
            <p><b>Location:</b> {b.facility?.location}</p>
            <p><b>Date:</b> {b.date}</p>
            <p><b>Time:</b> {b.startTime} – {b.endTime}</p>
            <p><b>Purpose:</b> {b.purpose || 'N/A'}</p>
            {b.status === 'pending' &&
              <button onClick={() => cancel(b._id)} style={styles.cancelBtn}>Cancel Booking</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page:      { minHeight:'100vh', background:'#f0f4f8' },
  navbar:    { background:'#336699', padding:'14px 30px', display:'flex', justifyContent:'space-between', alignItems:'center' },
  backBtn:   { padding:'6px 14px', background:'rgba(255,255,255,0.2)', color:'white', border:'none', borderRadius:6, cursor:'pointer' },
  content:   { padding:30, maxWidth:700, margin:'0 auto' },
  card:      { background:'white', padding:20, borderRadius:12, boxShadow:'0 2px 10px rgba(0,0,0,0.08)', marginBottom:16 },
  cancelBtn: { padding:'8px 16px', background:'#e74c3c', color:'white', border:'none', borderRadius:8, cursor:'pointer', marginTop:8 }
};

export default MyBookings;
