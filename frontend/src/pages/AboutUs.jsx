import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="about-us">
      <style>
        {`
          body {
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            overflow-x: hidden;
          }

          .about-us {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 60px 20px;
            color: #333;
            font-family: 'Poppins';
            min-height: 100vh;
            line-height: 1.6;
          }

          /* Back button styles */
          .back-button {
            position: absolute;
            top: 20px;
            left: 20px;
            padding: 10px 20px;
            font-size: 1em;
            color: #4CAF50;
            background-color: #fff;
            border: 2px solid #4CAF50;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.3s ease, color 0.3s ease;
          }

          .back-button:hover {
            background-color: #4CAF50;
            color: #fff;
          }

          /* Main content container with border */
          .content-container {
            border: 2px solid #4CAF50;
            border-radius: 10px;
            padding: 40px;
            max-width: 650px;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            margin-bottom: 60px;
          }

          h1 {
            color: #4CAF50;
            font-size: 2.4rem;
            margin-bottom: 20px;
            font-weight: bold;
            text-align: center;
            font-family: 'poppins';
          }

          p {
            margin: 20px 0;
            font-size: 1.15em;
            color: #555;
          }

          .highlight {
            color: #4CAF50;
            font-style: italic;
            font-weight: 600;
          }

          .divider {
            width: 80%;
            height: 2px;
            background-color: #4CAF50;
            margin: 30px auto;
          }

          .learn-more-button {
            margin-top: 30px;
            padding: 10px 20px;
            font-size: 1em;
            color: #fff;
            background-color: #4CAF50;
            border: none;
            border-radius: 8px;
            font-weight: bold;
            text-transform: uppercase;
            cursor: pointer;
            transition: background-color 0.3s ease, transform 0.3s ease;
          }

          .learn-more-button:hover {
            background-color: #43a047;
            transform: scale(1.05);
          }

        `}
      </style>

      
      <button className="back-button" onClick={() => navigate(-1)}>Back</button>

      <div className="content-container">
        <h1>About True Care</h1>
        <p>
          <span className="highlight">True Care</span> was founded with a mission to make mental health care accessible, compassionate, and comprehensive. We are dedicated to connecting users with skilled psychologists who can provide meaningful support on their journey to mental wellness.
        </p>
        <p>
          <span className="highlight">"Mental health is essential for a balanced life."</span> Our platform is built around this belief, aiming to remove barriers that prevent people from seeking help. Whether through online or in-person services, True Care empowers users to prioritize mental health with confidence and convenience.
        </p>
        <div className="divider"></div>
        <p>
          Our team is composed of professionals from both mental health and tech industries who share a common goal—to create a safe and supportive community for healing and growth. At True Care, we are committed to bridging the gap between people and quality mental health resources.
        </p>
        <p>
          We envision a world where mental health is accessible, understood, and valued. <span className="highlight">True Care</span> is more than a service; it’s a community dedicated to supporting each individual’s unique mental health journey.
        </p>
        <button className="learn-more-button">Learn More</button>
      </div>
    </div>
  );
};

export default AboutUs;
