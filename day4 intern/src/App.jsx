import { useState, useEffect } from 'react';
import axios from 'axios';
import Auth from './Auth'; // Import the new component
import './App.css';

// CRITICAL: Tell Axios to send cookies with EVERY request
axios.defaults.withCredentials = true; 

const API_URL = "http://localhost:5000/api/users"; 

function App() {
  const [loggedInUser, setLoggedInUser] = useState(null); // Track logged in user
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // ... (Keep your existing formData, image, editingId states here) ...

  // Fetch users only if logged in
  useEffect(() => {
    if (loggedInUser) {
      fetchUsers();
    }
  }, [loggedInUser]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:5000/api/auth/logout');
      setLoggedInUser(null); // Clear user from state
      setUsers([]); // Clear user list
    } catch (error) {
      console.error("Logout failed", error);
    }
  };


  if (!loggedInUser) {
    return <Auth onLoginSuccess={(user) => setLoggedInUser(user)} />;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>User Management</h1>
        <div>
          <span>Welcome, <strong>{loggedInUser.name}</strong> ({loggedInUser.role})</span>
          <button onClick={handleLogout} style={{ marginLeft: '15px', padding: '8px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

     
    </div>
  );
}

export default App;