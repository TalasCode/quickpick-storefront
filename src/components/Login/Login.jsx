import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { StoreContext } from '../../Context/StoreContext';
import './Login.css'; // Import the CSS file for styling

const Login = () => {
    const { handleLogin } = useContext(StoreContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    

    const handleLoginintern = async () => {
        console.log('Logging in with username:', username);
        console.log('Logging in with password:', password);
    
        const result = await handleLogin(username, password);
        console.log(result);
        
        if (result && result.success) {
            navigate(`/home`); // Redirect to home upon successful login
        } else {
            setError("Login failed. Please check your username and password and try again."); // Set a user-friendly error message
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="login-input"
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
            />
            <button onClick={handleLoginintern} className="login-button">Login</button>
            {error && <p className="error-message">{error}</p>} {/* Display error message */}
        </div>
    );
};

export default Login;