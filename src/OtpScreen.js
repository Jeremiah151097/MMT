import React, { useState } from 'react';

function OtpScreen({ onVerify }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleVerify = () => {
    if (otp === '123456') {
      onVerify();
    } else {
      setError('Invalid OTP');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h3>Enter OTP</h3>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
        />
        {error && <p className="error">{error}</p>}
        <button onClick={handleVerify}>Verify OTP</button>
      </div>
    </div>
  );
}

export default OtpScreen;
