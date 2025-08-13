import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosConfig';
import defaultImage from '../images/Psychologist.jpeg';

const PsychologistProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { psychologistName, psychologistId } = location.state || {};

  const handleNavigate = (path, state = {}) => {
    navigate(path, { state });
  };


  const [psychologist, setPsychologist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [animationClass] = useState('fade-in');

  const getImageUrl = (imageUrl) => {
    const serverUrl = 'http://localhost:3000/api/images/';
    return imageUrl ? `${serverUrl}${imageUrl.replace(/^(\.\/|\.\.\/)*/, '')}` : defaultImage;
  };

  useEffect(() => {
    const fetchPsychologistDetails = async () => {
      if (!psychologistName) {
        navigate('/psychologistLogin', { replace: true });
      }

      if (!psychologistName) {
        return null;
      }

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
  }, [psychologistName, navigate]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className={`psychologist-detail ${animationClass}`}>
        <div className="back-button" onClick={() => handleNavigate('/psychologistDashboard', { psychologistName, psychologistId })}>
        Back
      </div>
      <style>
        {`
          .psychologist-detail {
            display: flex;
            justify-content: center;
            padding: 3rem;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            opacity: 0;
            transform: translateY(20px);
            margin-bottom: 2rem;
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

          img {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            margin-bottom: 0rem;
            object-fit: cover;
            border: 4px solid #4CAF50;
          }

          h2 {
            font-size: 2.5rem;
            color: #333;
            font-weight: bold;
            font-family: 'poppins', arial-black;
          }

          .specialties, .description, .timings, .fees, .education, .languages, .location, .experience, .contact-info, .zoom-link, .rating {
            font-size: 1.1rem;
            color: #555;
            margin-top: 1rem;
            text-align: center;
            width: 100%;
          }
          
          .fees, .education, .languages, .location, .experience, .zoom-link, .rating {
            color: #4CAF50;
          }

          .back-button {
              position: absolute;
              display: flex;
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
        `}
      </style>

      {psychologist ? (
        <div className="profile-container">
          <img src={getImageUrl(psychologist.imageUrl) } alt={psychologistName} />
          <h2>{psychologist.name}</h2>
          
          <div className="specialties">
            <strong>Specialties: </strong> {psychologist.specialties?.join(', ') || 'N/A'}
          </div>
          
          <div className="description">
            <strong>Description: </strong> {psychologist.description || 'N/A'}
          </div>

          <div className="timings">
            <strong>Availability:</strong>
            <div>
              {psychologist.timings ? (
                Object.entries(psychologist.timings).map(([day, time]) => (
                  <div key={day}>
                    <strong>{day}: </strong> {time}
                  </div>
                ))
              ) : (
                <div>No availability listed</div>
              )}
            </div>
          </div>

          <div className="contact-info">
            <strong>Contact Information:</strong>
            <div>
              {psychologist.contactInfo ? (
                Object.entries(psychologist.contactInfo).map(([contact, value]) => (
                  <div key={contact}>
                    <strong>{contact}: </strong> {value}
                  </div>
                ))
              ) : (
                <div>No contact Information listed</div>
              )}
            </div>
          </div>

          <div className="fees">
            <strong>Fees: </strong> ₹{psychologist.fees || 'N/A'}
          </div>

          <div className="education">
            <strong>Education: </strong> {psychologist.education || 'N/A'}
          </div>

          <div className="languages">
            <strong>Languages Spoken: </strong> {psychologist.languagesSpoken?.join(', ') || 'N/A'}
          </div>

          <div className="location">
            <strong>Location: </strong> {psychologist.location || 'N/A'}
          </div>

          <div className="experience">
            <strong>Experience :{psychologist.experience || 'N/A'} years</strong> 
          </div>

          <div className="rating">
            <strong>Rating : {psychologist.rating || 'N/A'} </strong> 
          </div>

          <div className="zoom-link">
            <strong>Google-Meet-Link : {psychologist.zoomLink || 'N/A'} </strong> 
          </div>

          

        </div>
      ) : (
        <div>No details available for this psychologist.</div>
      )}
    </div>
  );
};

export default PsychologistProfile;
