import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import defaultImage from '../images/Psychologist.jpeg';

const PsychologistDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { psychologistName } = location.state || {};

  const [psychologist, setPsychologist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [animationClass, setAnimationClass] = useState('');
  
  const getImageUrl = (imageUrl) => {
    const serverUrl = 'http://localhost:3000/api/images/';
    return imageUrl ? `${serverUrl}${imageUrl.replace(/^(\.\/|\.\.\/)*/, '')}` : defaultImage;
  };

  useEffect(() => {
    const fetchPsychologistDetails = async () => {
      if (!psychologistName) {
        navigate('/userLogin');
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await axiosInstance.get(`/psychologists?name=${psychologistName}`);
        setPsychologist(response.data);
      } catch (error) {
        console.error('Error fetching psychologist details:', error);
        setError('Unable to fetch psychologist details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPsychologistDetails();
    setAnimationClass('fade-in');
  }, [psychologistName, navigate]);

  const handleOfflineClick = () => {
    const userId = localStorage.getItem('userId');
    navigate('/offline', { state: { userId, psychologistName } });
  };

  const handleOnlineClick = () => {
    const userId = localStorage.getItem('userId');
    navigate('/online', { state: { userId, psychologistName } });
  };

  if (loading) {
    return <div></div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className={`psychologist-detail ${animationClass}`}>
      <style>
        {`
          body{
            overflow-x: hidden;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
          }
          .psychologist-detail {
            display: flex;
            justify-content: center;
            padding: 3rem;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            margin-bottom: 2rem;
            opacity: 0;
            transform: translateY(20px);
          }

          .fade-in {
            animation: fadeIn 1s ease forwards;
          }

          @keyframes fadeIn {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .profile-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            border: 2px solid #4CAF50;
            border-radius: 12px;
            padding: 2rem;
            width: 100%;
            max-width: 650px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          }

          .profile-header {
            text-align: center;
            margin-bottom: 2rem;
          }

          img {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            margin-bottom: 1rem;
            object-fit: cover;
            border: 4px solid #4CAF50;
          }

          h2 {
            font-size: 2rem;
            color: #333;
            font-weight: bold;
            font-family: 'Poppins', arial-black; 
          }

          .specialties {
            font-size: 1.1rem;
            color: #333;
            margin-top: 1rem;
            text-align: center;
          }

          .description, .fees, .education, .languages {
            margin-top: 1.5rem;
            font-size: 1.1rem;
            color: #555;
            text-align: left;
            width: 100%;
          }

          .timings {
            display: flex;
            align-items: flex-start;
            font-size: 1.1rem;
            color: #555;
            width: 100%;
            margin-top: 0.5rem;
          }

          .timing-details {
            display: flex;
            margin-left: 30px;
            flex-wrap: wrap;
            gap: 1rem;
            justify-content: flex-start;
          }

          .timing-details div {
            display: flex;
            gap: 0.5rem;
            font-size: 1rem;
            color: #333;
            margin-right: 1rem;
          }

          .languages {
            color: #4CAF50;
            font-weight: bold;
          }

          .fees, .education {
            font-weight: bold;
            color: #333;
          }

          .footer {
            margin-top: 3rem;
            font-size: 1rem;
            text-align: center;
            color: #777;
          }

          .appointment-box {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;
            padding: 1rem;
            margin-top: 2rem;
            border-top: 2px solid #4CAF50;
          }

          .appointment-label {
            background-color: #4CAF50;
            color: white;
            padding: 0.75rem 1.5rem;
            font-size: 1.1rem;
            border-radius: 8px;
            text-align: center;
            font-weight: bold;
            width: fit-content;
          }

          .mode-button {
            background-color: #D96A28;
            color: white;
            padding: 0.75rem 1.5rem;
            font-size: 1.1rem;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: background-color 0.3s;
          }

          .mode-prefer {
            font-size: 17px;
          }

          .appointment-label:hover {
            background-color: #45A049;
          }
          
          .mode-button:hover {
            background-color: #BF5A20;
          }

          .mode-buttons {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
          }

          .back-button{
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

          /* Bubble animation */
          .bubble {
              position: absolute;
              bottom: 0;
              background-color: #E5F9FF;
              border-radius: 50%;
              animation: bubbleFloat 1s ease-in infinite;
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
                  transform: translateY(-170vh) scale(1);
                  opacity: 0;
              }
          }

          .psychologist-detail > *:not(.bubble) {
            z-index: 10;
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
        `}
      </style>

      <div className="back-button" onClick={() => navigate(-1)}>
        Back
      </div>

      {/* Bubble Elements */}
      {[...Array(30)].map((_, index) => (
        <div
          key={index}
          className="bubble"
          style={{
            width: `15px`,
            height: `15px`,
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 9}s`,
            animationDuration: `${Math.random() * 9 + 20}s`,
          }}
        ></div>
      ))}

      {psychologist ? (
        <div className="profile-container">
          <div className="profile-header">
            <img src={getImageUrl(psychologist.imageUrl)} alt={psychologist.name} />
            <h2>{psychologist.name}</h2>
            <div className="specialties">
              <strong>Specialties:</strong> {psychologist.specialties?.join(', ') || 'N/A'}
            </div>
          </div>

          <div className="description">
            <strong>Description:</strong> {psychologist.description || 'N/A'}
          </div>

          <div className="timings">
            <strong>Availability:</strong>
            <div className="timing-details">
              {psychologist.timings ? (
                Object.entries(psychologist.timings).map(([day, time]) => (
                  <div key={day}>
                    <strong>{day}:</strong> {time}
                  </div>
                ))
              ) : (
                <div>No availability listed</div>
              )}
            </div>
          </div>

          <div className="fees">
            <strong>Fees:</strong> ₹{psychologist.fees || 'N/A'}
          </div>

          <div className="education">
            <strong>Education:</strong> {psychologist.education || 'N/A'}
          </div>

          <div className="languages">
            <strong>Languages Spoken:</strong> {psychologist.languagesSpoken?.join(', ') || 'N/A'}
          </div>

          <div className="appointment-box">
            <div className="appointment-label">Book-Appointment</div>
            <p className='mode-prefer'>Which Mode do you prefer:</p>
            <div className="mode-buttons">
              <button className="mode-button" onClick={handleOfflineClick}>Offline-Mode</button>
              <button className="mode-button" onClick={handleOnlineClick}>Online-Mode</button>
            </div>
          </div>
        </div>
      ) : (
        <div>No details available for this psychologist.</div>
      )}
    </div>
  );
};

export default PsychologistDetail;
