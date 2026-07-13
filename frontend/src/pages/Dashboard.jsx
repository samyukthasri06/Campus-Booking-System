import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Dashboard() {
  const [facilities, setFacilities] = useState([]);
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/facilities')
      .then(res => setFacilities(res.data))
      .catch(err => console.error(err));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <h2 style={{margin:0, color:'white'}}>Campus Facility Booking</h2>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <span style={{color:'white'}}>Hi, {user?.name}</span>
          <Link to="/mybookings" style={styles.navlink}>My Bookings</Link>
          <button onClick={logout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>
      <div style={styles.content}>
        <h3>Available Facilities</h3>
        {facilities.length === 0 && <p style={{color:'#888'}}>No facilities yet. Admin needs to add facilities first.</p>}
        <div style={styles.grid}>
          {facilities.map(f => (
            <div key={f._id} style={styles.card}>
              <h3 style={{color:'#336699', marginBottom:6}}>{f.name}</h3>
              <p><b>Type:</b> {f.type}</p>
              <p><b>Location:</b> {f.location}</p>
              <p><b>Capacity:</b> {f.capacity}</p>
              <p style={{color: f.isAvailable ? 'green' : 'red'}}>
                {f.isAvailable ? '✅ Available' : '❌ Not Available'}
              </p>
              {f.isAvailable &&
                <Link to="/book" state={{ facility: f }}>
                  <button style={styles.bookBtn}>Book Now</button>
                </Link>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page:      { minHeight:'100vh', background:'#f0f4f8' },
  navbar:    { background:'#336699', padding:'14px 30px', display:'flex', justifyContent:'space-between', alignItems:'center' },
  navlink:   { color:'white', textDecoration:'none', background:'rgba(255,255,255,0.2)', padding:'6px 14px', borderRadius:6 },
  logoutBtn: { padding:'6px 14px', background:'#e74c3c', color:'white', border:'none', borderRadius:6, cursor:'pointer' },
  content:   { padding:30 },
  grid:      { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:20, marginTop:16 },
  card:      { background:'white', padding:20, borderRadius:12, boxShadow:'0 2px 10px rgba(0,0,0,0.08)' },
  bookBtn:   { width:'100%', padding:10, background:'#336699', color:'white', border:'none', borderRadius:8, cursor:'pointer', marginTop:8 }
};

export default Dashboard;
