import React from 'react';

function Header({ onLogout }) {
  return (
    <header className="App-header" style={{
      padding: '10px 20px',
      borderBottom: '1px solid #ccc',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Left Section: Logo and Title */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img
          src="/entry-education-favicon.png"
          alt="App Logo"
          style={{ width: '30px', height: 'auto'}}
        />
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Entry Education</div>
      </div>

      {/* Center Logo (optional) */}
      {/* <img
        src="/aXLogoOriginal.svg"
        alt="AX Logo"
        style={{ width: '150px', height: 'auto' }}
      /> */}

      {/* Right Section: Logout Button */}
      <button
        onClick={onLogout}
        className='btn-all'
      >
        Logout
      </button>
    </header>
  );
}

export default Header;
