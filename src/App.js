import React, { useState } from 'react';
import Header from './Header';
import MainPage from './MainPage';
import LoginPage from './login';
// import Footer from './Footer'; // Uncomment if you have a Footer component

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <div style={{ paddingBottom: '60px' }}>
      {isLoggedIn && <Header onLogout={handleLogout} />}

      {isLoggedIn ? (
        <>
          {/* Table at the top */}
          {/* <table
            border="1"
            cellPadding="10"
            style={{
              width: '100%',
              marginBottom: '20px',
              borderCollapse: 'collapse',
            }}
          >
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>John Doe</td>
                <td>john@example.com</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Jane Smith</td>
                <td>jane@example.com</td>
              </tr>
            </tbody>
          </table> */}

          {/* Main Page */}
          <MainPage />
        </>
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}

      {/* <Footer /> */}
    </div>
  );
}

export default App;
