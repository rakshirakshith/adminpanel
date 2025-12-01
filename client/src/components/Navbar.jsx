import React from "react";

export default function Navbar(){
  return (
    <header style={{
      height: 60, display: 'flex', alignItems: 'center',
      padding: '0 20px', borderBottom: '1px solid #e5e7eb', background: '#fff'
    }}>
      <div style={{fontWeight:700}}>Admin Panel</div>
      <div style={{marginLeft:'auto'}}> 
        {/* simple right-side area */}
        <span style={{marginRight:12}}>Rakshith</span>
        <button onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
                style={{padding:'6px 10px', borderRadius:6, border:'1px solid #ddd', background:'#f8fafc'}}>
          Logout
        </button>
      </div>
    </header>
  )
}
