import React, { useState } from 'react';
import './login.css';

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [showOtpPopup, setShowOtpPopup] = useState(false);
 const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [users, setUsers] = useState([]);
const API_URL = "http://199.188.207.96:8001/api/UserAuth/AuthenticateUser";
  const [otpError, setOtpError] = useState('');

  const handleLogin = () => {
     fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ "userName": "Admin", "password": "Admin" })
    })
      .then(res => res.json())
      .then(newUser => {
        setUsers([...users, newUser]);
      })
      .catch(err => console.error("Add error:", err));
console.log(users);
    if (email === 'Admin' && password === 'Admin') {
      if (remember) {
        localStorage.setItem('rememberedUser', JSON.stringify({ email, password }));
      } else {
        localStorage.removeItem('rememberedUser');
      }
      setShowOtpPopup(true); // Show OTP popup instead of directly logging in
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };
const handleOtpChange = (index, value) => {
  if (/^\d?$/.test(value)) { // Accept only digits or empty
    const newOtp = [...otpDigits];
    newOtp[index] = value;
    setOtpDigits(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  }
};

  const handleOtpSubmit = () => {
  const fullOtp = otpDigits.join('');
  if (fullOtp === '1111') {
    setShowOtpPopup(false);
    onLogin(); // Successfully login
  } else {
    setOtpError('Invalid OTP');
  }
};


  return (
    <div className="login-container">
      <div className="login-box">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/entry-education-favicon.png"
            alt="App Logo"
            style={{ width: '25px', height: 'auto' }}
          />
          <p style={{ fontSize: '14px', fontWeight: 'bold' }}>Entry Education</p>
        </div>

        <label>Login Id</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="login-options">
          <div>
            <label className="remember-me">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Stay signed in
            </label>
          </div>
          <div style={{ paddingTop: '15px' }}>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>
        </div>

        {error && <p className="error">{error}</p>}

        <button className='mt-20' onClick={handleLogin}>Sign In</button>
      </div>

      {showOtpPopup && (
  <div className="otp-popup-overlay">
    <div className="otp-popup">
      <h3>Enter OTP</h3>
      <div className="otp-input-container">
        {otpDigits.map((digit, index) => (
          <input
            key={index}
            id={`otp-input-${index}`}
            type="text"
            maxLength="1"
            className="otp-input"
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
          />
        ))}
      </div>
      {otpError && <p className="error">{otpError}</p>}
      <button className="otp-button" onClick={handleOtpSubmit}>
        Verify OTP
      </button>
    </div>
  </div>
)}

    </div>
  );
}

export default LoginPage;
