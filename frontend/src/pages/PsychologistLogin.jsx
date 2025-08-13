import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';

const PsychologistLogin = () => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axiosInstance.post('/psychologistLogin', {
        identifier,
        password,
      });

      if (response.data.success) {
        const { psychologistName , psychologistId } = response.data;

        navigate('/psychologistDashboard', {
          state: { psychologistName, psychologistId },
        });
      } else {
        setError('Invalid credentials');
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="back-button" onClick={() => navigate('/loginChoice')}>
        Back
      </div>
      <div className="help-button" onClick={() => navigate('/psychologistHelp')}>
        Help
      </div>

      {[...Array(30)].map((_, index) => (
        <div
          key={index}
          className="bubble"
          style={{
            width: `15px`,
            height: `15px`,
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 9+ 3}s`,
            animationDuration: `${Math.random() * 9 + 10}s`,
          }}
        ></div>
      ))}
      
      <style>
        {`
          /* Remove scrollbar on the entire page */
          body, html {
              overflow: hidden;
          }
          /* General styling for container */
          .login-container {
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              height: 100vh;
              background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
              position: relative;
          }

          /* Form container styling */
          .login-form {
              border: 2px solid #4CAF50;
              padding: 20px;
              border-radius: 10px;
              max-width: 300px;
              width: 100%;
              background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
              box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
          }

          .input-box {
              border: 2px solid #4CAF50;
              border-radius: 5px;
              padding: 8px;
              margin-bottom: 15px;
              background: linear-gradient(135deg, #E6E6FA, #ffffff);
              display: flex;
          }

          .input-box input {
              border: none;
              outline: none;
              background: linear-gradient(135deg, #E6E6FA, #ffffff);
              width: 100%;
              font-size: 16px;
          }

          .back-button, .help-button {
              position: absolute;
              top: 20px;
              padding: 10px 20px;
              border: 2px solid #4CAF50;
              border-radius: 5px;
              background-color: white;
              cursor: pointer;
              color: #4CAF50;
              font-weight: bold;
              transition: transform 0.3s ease, background-color 0.3s ease;
          }

          .back-button {
              left: 20px;
              animation: slideInLeft 0.8s ease-out;
          }

          .help-button {
              right: 20px;
              animation: slideInRight 0.8s ease-out;
          }

          .back-button:hover, .help-button:hover {
              transform: scale(1.1);
              background-color: #e7f6e7;
          }

          .error-message {
              color: red;
              margin-top: 10px;
          }

          .login-button {
              width: 100%;
              padding: 10px;
              background-color: #4CAF50;
              color: #fff;
              border: none;
              border-radius: 10px;
              cursor: pointer;
              font-weight: bold;
          }

          .login-button:hover {
              background-color: #45a049;
          }

          .forgot-password {
              margin-top: 15px;
              text-align: center;
          }

          .forgot-password a {
              font-size: 17px;
              font-weight: bold;
              color: #4CAF50;
              text-decoration: none;
              transition: color 0.3s ease, border-bottom 0.3s ease;
          }

          .forgot-password a:hover {
              color: #45a049;
              border-bottom: 2px solid #4CAF50;
          }

          @keyframes slideInLeft {
              from {
                  opacity: 0;
                  transform: translateX(-50px);
              }
              to {
                  opacity: 1;
                  transform: translateX(0);
              }
          }

          @keyframes slideInRight {
              from {
                  opacity: 0;
                  transform: translateX(50px);
              }
              to {
                  opacity: 1;
                  transform: translateX(0);
              }
          }

          /* Bubble animation */
          .bubble {
              position: absolute;
              bottom: 0;
              background-color: #E5F9FF;
              border-radius: 50%;
              animation: bubbleFloat 8s ease-in infinite;
              opacity: 0;
              z-index: 1;
          }

          /* Keyframes for bubble floating animation */
          @keyframes bubbleFloat {
              0% {
                  transform: translateY(0) scale(0.5);
                  opacity: 0;
              }
              50% {
                  opacity: 1;
              }
              100% {
                  transform: translateY(-100vh) scale(1);
                  opacity: 0;
              }
          }

          .login-container > *:not(.bubble) {
            z-index: 10;
          }
        `}
      </style>

      <div className="login-form">
        <form onSubmit={handleLogin}>
          <div className="input-box">
            <input
              type="text"
              placeholder="Name or Email"
              id="identifier"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          </div>
          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>

      <div className="forgot-password">
        <Link to="/forgot">Forgot Password?</Link>
      </div>
    </div>
  );
};

export default PsychologistLogin;
