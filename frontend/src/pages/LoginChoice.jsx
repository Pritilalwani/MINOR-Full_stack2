import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginChoice = () => {
  const navigate = useNavigate();

  const handlePsychologistLogin = () => {
    navigate('/psychologistLogin');
  };

  const handleUserLogin = () => {
    navigate('/userLogin');
  };

  const handleBackClick = () => {
    navigate('/');
  };

  return (
    <div className="page-container">
      <style>
        {`
          body {
            overflow: hidden;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            margin: 0;
            padding: 0;
            animation: fadeIn 1s ease-in-out;
          }

          .page-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 30px;
            justify-content: center;
            margin-top: 0px;
            height: 100vh;
            box-sizing: border-box;
            animation: fadeIn 1s ease-in-out;
          }

          .button-container {
            display: flex;
            gap: 100px; /* Increased gap between boxes by 40px */
            justify-content: center;
            width: 90%;
            max-width: 800px;
            animation: slideUp 1s ease-out;
          }

          .box {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 40px 40px;
            background: linear-gradient(135deg, #E6E6FA, #ffffff);
            border: 2px solid #4CAF50;
            border-radius: 10px;
            text-align: center;
            width: 300px; /* Decreased width by 10% */
            height: auto; /* Adjusted height */
            box-sizing: border-box;
            margin-bottom: 50px;
            font-family: 'Poppins', arial-black;
            opacity: 0;
            animation: fadeInUp 1s ease-out forwards;
          }

          .text {
            font-size: 21px;
            margin-bottom: 25px;
            font-weight: 500;
            color: #4CAF50;
            font-family: 'Poppins', arial-black;
          }

          .button {
            padding: 12px 25px;
            font-size: 1.2rem;
            cursor: pointer;
            background-color: #4CAF50;
            color: #fff;
            border: none;
            border-radius: 5px;
            width: 100%;
            font-family: 'Poppins', arial-black;
            transition: transform 0.3s ease, background-color 0.3s ease;
          }

          .button:hover {
            transform: scale(1.05);
            background-color: #45a049;
          }

          .back-button {
            position: absolute;
            left: 20px;
            top: 20px;
            padding: 12px 20px;
            border: 2px solid #4CAF50;
            border-radius: 5px;
            background-color: F5F5F5;
            cursor: pointer;
            color: #4CAF50;
            font-weight: bold;
            font-size: 16px;
            transition: transform 0.3s ease, background-color 0.3s ease;
          }
        
          .back-button:hover {
            background-color: #4CAF50;
            color: white;
          }

          .back-button {
            left: 20px;
            animation: slideInLeft 0.8s ease-out;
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

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              transform: translateY(50px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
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

      <div>
        <button onClick={handleBackClick} className="back-button">
          Back
        </button>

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
      </div>
      <div className="button-container">
        <div className="box">
          <p className="text">Are you a User?</p>
          <button onClick={handleUserLogin} className="button">User-Login</button>
        </div>

        <div className="box">
          <p className="text">Are you a Psychologist?</p>
          <button onClick={handlePsychologistLogin} className="button">Psychologist-Login</button>
        </div>
      </div>
    </div>
  );
};

export default LoginChoice;
