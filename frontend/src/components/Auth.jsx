import React, { useState } from 'react';

function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    const authEndpoint = isLogin ? `${apiUrl}/token` : `${apiUrl}/register`; // Assuming a /register endpoint for simplicity, which needs to be implemented in backend

    try {
      const response = await fetch(authEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded', // For login (form-data)
          // For registration, you'd typically use 'application/json'
        },
        body: new URLSearchParams({
          username: username,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Authentication failed');
      }

      const data = await response.json();
      if (isLogin) {
        localStorage.setItem('accessToken', data.access_token);
        onLoginSuccess();
      } else {
        setMessage('Registration successful! Please log in.');
        setIsLogin(true); // Switch to login after successful registration
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Username:
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Password:
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <p>
        {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'Register here' : 'Login here'}
        </button>
      </p>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Auth;
