import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate('/userLogin');
  };

  return (
    <div className="page-wrapper">

      {[...Array(30)].map((_, index) => (
        <div
          key={index}
          className="bubble"
          style={{
            width: `15px`,
            height: `15px`,
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 9 + 3}s`,
            animationDuration: `${Math.random() * 9 + 10}s`,
          }}
        ></div>
      ))}
      <button onClick={handleBackClick} className="back-button">
        Back
      </button>
      <div className="container">
        <h2 className="heading">Forgot Password?</h2>
        <form className="form">
          <div className="input-box">
            <input
              type="email"
              id="email"
              placeholder="       Enter your Email address"
              className="input"
              required
            />
          </div>
          <button type="submit" className="submit-button">
            Send Reset Link
          </button>
        </form>
      </div>

      <style>
        {`
          .page-wrapper {
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            position: relative;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
          }
          .container {
            width: 100%;
            max-width: 400px;
            padding: 20px;
            text-align: center;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            border-radius: 8px;
            background-color: white;
            border: 2px solid #4CAF50;
            z-index: 1;
          }
          .back-button {
              position: absolute;
              left: 20px;
              top: 20px;
              padding: 12px 20px;
              border: 2px solid #4CAF50;
              border-radius: 5px;
              background-color: white;
              cursor: pointer;
              color: #4CAF50;
              font-weight: bold;
              font-size:16px;
              transition: transform 0.3s ease, background-color 0.3s ease;
            }
        
          /* Entrance animation for back and help buttons */
          .back-button {
              left: 20px;
              animation: slideInLeft 0.8s ease-out;
          }

          .back-button:hover {
            background-color: #4CAF50;
            color: white;
          }
          .heading {
            font-size: 25px;
            margin-bottom: 20px;
            font-family: 'Poppins', arial-black;
            color: #333;
          }
          .form {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .input-box {
            width: 75%;
            padding: 0px;
            border: 2px solid #4CAF50;
            border-radius: 5px;
            margin-bottom: 15px;
          }
          .input {
            width: 80%;
            padding: 10px;
            border: none;
            outline: none;
            font-size: 16px;
            background-color: white;
          }
          .submit-button {
            width: 45%;
            padding: 10px;
            color: #fff;
            background-color: #4CAF50;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 17px;
            font-family: 'Poppins', arial-black;
          }
            /* Keyframes for entrance animations */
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

          /* Bubble animation */
          .bubble {
              position: absolute;
              bottom: 0;
              background-color: #E5F9FF;
              border-radius: 50%;
              animation: bubbleFloat 8s ease-in infinite;
              opacity: 0;
              z-index: 0;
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
        `}
      </style>
    </div>
  );
};

export default ForgotPassword;
