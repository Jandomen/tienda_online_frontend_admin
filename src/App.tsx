import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import Login from './components/Login';

const App: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (auth) {
      const { loggedIn, expiration } = JSON.parse(auth);
      if (loggedIn && new Date().getTime() < expiration) {
        setLoggedIn(true);
      } else {
        localStorage.removeItem('adminAuth');
      }
    }
  }, []);

  const handleLogin = () => setLoggedIn(true);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={loggedIn ? <AdminDashboard /> : <Login onLogin={handleLogin} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
