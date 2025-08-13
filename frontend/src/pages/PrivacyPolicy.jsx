import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="privacy-policy-page">
      <style>
        {`
          body {
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            overflow-x: hidden;
            margin: 0;
            padding: 0;
          }

          .privacy-policy {
            max-width: 650px;
            display: flex;
            flex-direction: column;
            margin: 70px auto;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            font-family: Arial, sans-serif;
            color: #333;
            border-radius: 10px;
            border: 2px solid #4CAF50;
            padding: 2rem;
            position: relative;
          }

          .privacy-policy h1 {
            font-size: 2rem;
            color: #2c3e50;
            margin-bottom: 10px;
            text-align: center;
            font-family: 'Poppins', arial-black;
          }

          .privacy-policy h2 {
            font-size: 1.5rem;
            color: #4CAF50;
            margin-top: 20px;
            font-family: 'Poppins', arial-black;
          }

          .privacy-policy p {
            font-size: 1rem;
            line-height: 1.8;
            margin-bottom: 15px;
            font-family: 'Poppins', arial-black;
          }

          .privacy-policy a {
            color: #4CAF50;
            text-decoration: none;
          }

          .privacy-policy a:hover {
            text-decoration: underline;
          }

          .back-button {
            position: absolute;
            left: 20px;
            top: 20px;
            padding: 10px 20px;
            border: 2px solid #4CAF50;
            border-radius: 5px;
            background-color: white;
            cursor: pointer;
            color: #4CAF50;
            font-weight: bold;
            transition: transform 0.3s ease, background-color 0.3s ease;
            z-index: 10; /* Ensures it's above bubbles */
          }

          .back-button:hover {
            background-color: #4CAF50;
            color: white;
          }

          .bubbles {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
          }

          .bubble {
            position: absolute;
            background-color: #E5F9FF;
            border-radius: 50%;
            animation: bubbleFloat 8s ease-in infinite;
            opacity: 0;
          }

          @keyframes bubbleFloat {
            0% {
              transform: translateY(100vh) scale(0.5);
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              transform: translateY(-10vh) scale(1.2);
              opacity: 0;
            }
          }
        `}
      </style>

      <div className="back-button" onClick={() => navigate('/')}>Back</div>

      <div className="bubbles">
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
      </div>

      <div className="privacy-policy">
        <h1>Privacy Policy</h1>
        <p>
          We are committed to protecting your privacy. This privacy policy outlines how we handle your personal information to provide you with a safe and secure experience.
        </p>

        <h2>Information We Collect</h2>
        <p>
          We may collect personal information such as your name, email address, and mental health details to provide tailored recommendations and support. Your data is collected only with your consent and for the purpose of improving your mental health journey.
        </p>

        <h2>How We Use Your Information</h2>
        <p>
          The information we collect is used to enhance our services and provide personalized recommendations based on your responses to the questionnaire. We take security measures to protect your data from unauthorized access.
        </p>

        <h2>Data Protection</h2>
        <p>
          Your privacy is a priority, and we implement strict data protection protocols. We ensure that your information is stored securely and only accessible by authorized personnel.
        </p>

        <h2>Changes to Our Privacy Policy</h2>
        <p>
          We may update our privacy policy from time to time. Any changes will be communicated to you via email or on our website to keep you informed.
        </p>

        <p>If you have any questions about our privacy practices, feel free to <a href="mailto:support@mentalhealthwebsite.com">contact us</a>.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
