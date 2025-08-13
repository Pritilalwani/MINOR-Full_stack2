import React, {useEffect} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const PsychologistMessages = () => {
  const messages = [
    { id: 1, sender: "Ritvik Raikwar", content: "Hello, I need some advice regarding stress.", date: "2024-11-14" },
    { id: 2, sender: "Priyal Modi", content: "Can you help me with anxiety management?", date: "2024-11-13" },
    { id: 3, sender: "Priti Lalwani", content: "I would like to book an appointment.", date: "2024-11-12" }
  ];

  const location = useLocation();
  const navigate = useNavigate();
  const { psychologistName, psychologistId } = location.state || {};

  const handleNavigate = (path, state = {}) => {
    navigate(path, { state });
  };

  useEffect(() =>{
    if(!psychologistName)
      navigate('/psychologistLogin', {  state: null, replace: true });
      return;
    }
  )

  return (
    <>
      <style>
        {`
          body, html {
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
          }
          .container {
            padding: 30px;
            max-width: 700px;
            margin: 40px auto;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #333;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            border-radius: 12px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            transition: box-shadow 0.3s ease;
            margin-bottom: 80px;
          }
          .container:hover {
            box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
          }
          .heading {
            font-size: 28px;
            color: #333;
            margin-bottom: 25px;
            text-align: center;
            border-bottom: 2px solid #ddd;
            padding-bottom: 10px;
          }
          .message-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }
          .message-card {
            padding: 20px;
            background: linear-gradient(135deg, #e9f5ff, #f9fcff);
            border-radius: 10px;
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .message-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          }
          .sender {
            font-size: 20px;
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 8px;
          }
          .content {
            font-size: 16px;
            color: #555;
            margin-bottom: 10px;
            line-height: 1.6;
          }
          .date {
            font-size: 14px;
            color: #888;
            text-align: right;
            font-style: italic;
          }

          .back-button {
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

          .back-button:hover {
              transform: scale(1.1);
              background-color: #e7f6e7;
          }

          /* Animated background decorations */
                    .floating-bubbles {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        overflow: hidden;
                        z-index: 0;
                    }

                    .bubble {
                        position: absolute;
                        bottom: -100px;
                        width: 40px;
                        height: 40px;
                        background-color: rgba(173, 216, 230, 0.6);
                        border-radius: 50%;
                        animation: bubble-animation 12s ease-in-out infinite;
                        opacity: 0.8;
                    }

                    .bubble:nth-child(2) { width: 60px; height: 60px; left: 25%; animation-duration: 15s; }
                    .bubble:nth-child(3) { width: 20px; height: 20px; left: 50%; animation-duration: 18s; }
                    .bubble:nth-child(4) { width: 50px; height: 50px; left: 75%; animation-duration: 20s; }
                    
                    @keyframes bubble-animation {
                        0% { transform: translateY(0); opacity: 0.8; }
                        50% { opacity: 1; }
                        100% { transform: translateY(-100vh); opacity: 0.3; }
                    }
        `}
      </style>
      
      <div className="back-button" onClick={() => handleNavigate('/psychologistDashboard', { psychologistName, psychologistId })}>
        Back
      </div>
      
      <div className="container">
        
        <h2 className="heading">Messages</h2>
        <div className="message-list">
          {messages.map((message) => (
            <div key={message.id} className="message-card">
              <h4 className="sender">From: {message.sender}</h4>
              <p className="content">{message.content}</p>
              <p className="date">Date: {message.date}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default PsychologistMessages;
