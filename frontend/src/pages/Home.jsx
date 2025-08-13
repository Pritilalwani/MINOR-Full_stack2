import React from 'react';
import { Link } from 'react-router-dom';
import trueCareLogo from '../pages/TrueCare.jpeg';

const Home = () => {
  return (
    <div className="home">
      <style>
        {`
          .home {
              font-family: 'Poppins', sans-serif;
              color: #333;
              margin: 0;
              padding: 0;
              margin-bottom: 50px;
              overflow-x: hidden;
          }

          /* General Section Styling */
          .section {
              padding: 60px 20px;
              text-align: center;
              position: relative;
          }

          .section h2 {
              font-size: 2.5rem;
              font-family: 'poppins';
              margin-bottom: 20px;
              color: #4CAF50;
              animation: fadeIn 1s ease-in-out;
          }

          .section p {
              font-size: 1.2rem;
              color: #555;
              line-height: 1.6;
              max-width: 800px;
              margin: 0 auto 30px auto;
              animation: fadeIn 1s ease-in-out;
          }

          .section-buttons {
              display: flex;
              justify-content: center;
              gap: 20px;
              margin-top: 20px;
          }

          .section-buttons a {
              text-decoration: none;
              font-weight: bold;
              padding: 12px 24px;
              border-radius: 5px;
              background-color: #4CAF50;
              color: white;
              border: none;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              transition: transform 0.3s, background-color 0.3s;
          }

          .section-buttons a:hover {
              background-color: #45a049;
              transform: scale(1.1);
          }

          /* Hero Section */
          .hero {
              background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
              padding: 93px 20px;
              text-align: center;
          }

          .hero img {
              width: 150px;
              border-radius: 10px;
              margin-bottom: 20px;
              animation: fadeInDown 1s ease-in-out;
          }

          .hero h1 {
              font-size: 3rem;
              color: #333;
              font-family: 'poppins';
              animation: fadeInDown 1s ease-in-out;
          }

          .hero h5 {
              font-size: 1.5rem;
              color: #555;
              font-family: 'poppins';
              margin-top: 10px;
              animation: fadeInDown 1s ease-in-out;
          }

          /* About Section */
          .about {
              background-color: #f9f9f9;
          }

          /* Services Section */
          .services {
            background: linear-gradient(135deg, #FFDDC1, #FFD6E8);
            color: #333;
          }

          .contact-wrapper {
            background-color: #E6F7FF;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            margin: 20px;
            }

          .contact-info {
            text-align: center;
            font-family: 'poppins';
          }

          /* Keyframes for animations */
          @keyframes fadeInDown {
              from {
                  opacity: 0;
                  transform: translateY(-20px);
              }
              to {
                  opacity: 1;
                  transform: translateY(0);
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
        `}
      </style>

      {/* Hero Section */}
      <div className="hero">
        <img src={trueCareLogo} alt="True Care Logo" />
        <h1>Welcome to True Care</h1>
        <h5>Your Healing Journey Starts Here!</h5>
      </div>

      {/* About Section */}
      <div className="section about">
        <h2>About Us</h2>
        <p>
          At True Care, we believe that mental health is just as important as physical health. Our mission is to provide a safe, supportive environment where individuals can find professional psychological assistance. We connect patients with experienced, compassionate psychologists who can guide them through their healing journey.
        </p>
        <p>
          Whether you are struggling with anxiety, depression, relationship issues, or any other mental health concern, we are here to help. We offer both online and offline therapy sessions, ensuring that everyone has access to the care they need. 
        </p>
        <div className="section-buttons">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/aboutUs">Learn More About Us</Link>
        </div>
      </div>

      {/* Services Section */}
      <div className="section services">
        <h2>Our Services</h2>
        <p>
          At True Care, we offer a range of mental health services designed to address various needs. Our goal is to offer personalized care tailored to your specific situation. <br></br>Here is how we can help:
        </p>
        <ol style={{ textAlign: 'left', maxWidth: '800px', margin: '0 auto' }}>
          <li><strong>Online Counseling Sessions:</strong> Accessible from the comfort of your home, with licensed therapists available through video calls.</li>
          <li><strong>Offline Consultations:</strong> In-person sessions with experienced professionals at our centers.</li>
          <li><strong>Workshops and Seminars:</strong> Learn about mental health, coping mechanisms, and emotional well-being in interactive group settings.</li>
          <li><strong>Mental Wellness Resources:</strong> Access to helpful articles, podcasts, and self-help tools to guide your journey to well-being.</li>
        </ol>
        <div className="section-buttons">
          <Link to="/services">Explore Now</Link>
          <Link to="/loginChoice">Login</Link>
          <Link to="/registerChoice">Register Now</Link>
        </div>
      </div>

      <div style={{backgroundColor: '#E6F7FF'}}className="section contact">
  <h2>Contact Us</h2>
  <p>
    At True Care, we are always here to listen and support you. Whether you have questions, need more information about our services, or want to schedule an appointment, don't hesitate to get in touch. Here’s how you can reach us:
  </p>
  <div className="contact-wrapper">
    <div className="contact-info">
      <p>Email: <strong>truecare@gmail.com</strong></p>
      <p>Phone: <strong>+1-234-567-890</strong></p>
      <p>Address: <strong>123 Wellness Street, Indore, Madhya Pradesh, India</strong></p>
    </div>
  </div>
</div>

    </div>
  );
};

export default Home;
