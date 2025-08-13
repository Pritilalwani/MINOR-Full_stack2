import React from 'react';

const Services = () => {
  return (
    <div className="services-page">
      <style>
        {`
          .services-page {
              font-family: 'Poppins', sans-serif;
              color: #333;
              margin: 0;
              margin-bottom: 50px;
              padding: 0;
              background-color: #f3f4f6;
              text-align: center;
          }

          .header-section {
              padding: 60px 20px;
              background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
              color: #4CAF50;
          }

          .header-section h1 {
              font-family: 'poppins';
              font-size: 3rem;
              margin-bottom: 10px;
          }

          .header-section p {
              font-family: 'poppins';
              font-size: 1.3rem;
              margin: 0 auto;
              max-width: 800px;
          }

          .service-container {
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              padding: 40px 20px;
              gap: 20px;
          }

          .service-card {
              background: white;
              padding: 30px;
              margin: 10px;
              border-radius: 12px;
              box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
              max-width: 350px;
              flex: 1;
              transition: transform 0.3s, box-shadow 0.3s;
          }

          .service-card:hover {
              transform: translateY(-10px);
              box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2);
          }

          .service-card h2 {
              font-size: 1.8rem;
              color: #4CAF50;
              margin-bottom: 15px;
          }

          .service-card p {
              color: #555;
              font-size: 1.1rem;
              line-height: 1.6;
              margin-bottom: 20px;
              text-align: justify;
          }

          .service-card a {
              display: inline-block;
              text-decoration: none;
              font-weight: bold;
              padding: 10px 20px;
              border-radius: 5px;
              background-color: #4CAF50;
              color: white;
              transition: background-color 0.3s, transform 0.3s;
          }

          .service-card a:hover {
              background-color: #45a049;
              transform: scale(1.1);
          }

          .back-link {
              display: inline-block;
              margin: 30px 0;
              text-decoration: none;
              font-weight: bold;
              color: #4CAF50;
              font-size: 1.1rem;
          }

          .back-link:hover {
              text-decoration: underline;
          }

          /* Animations for header text */
          .header-section h1,
          .header-section p {
              animation: fadeInDown 1s ease-in-out;
          }

          /* Keyframes */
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
        `}
      </style>

      {/* Header Section */}
      <div className="header-section">
        <h1>Our Services</h1>
        <p>
          At True Care, we offer a range of services designed to support your mental well-being and foster personal growth. 
          Explore how we can help you lead a balanced and fulfilling life.
        </p>
      </div>

      <div className="service-container">
        <div className="service-card">
          <h2>Workshops and Seminars</h2>
          <p>
            Engage in interactive sessions to learn about mental health, coping mechanisms, and emotional well-being. 
            Our workshops provide a supportive environment to grow and connect with others.
          </p>
          <a href="/services">Learn More</a>
        </div>

        <div className="service-card">
          <h2>Mental Wellness Resources</h2>
          <p>
            Discover a library of helpful articles, podcasts, and self-help tools curated by experts to guide your journey 
            toward mental well-being. Start taking small steps today.
          </p>
          <a href="/services">Explore Resources</a>
        </div>
      </div>
    </div>
  );
};

export default Services;
