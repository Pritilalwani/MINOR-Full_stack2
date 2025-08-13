import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const PsychologistAppointments = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { psychologistId, psychologistName } = location.state || {};

  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleNavigate = (path, state = {}) => {
    navigate(path, { state });
  };

  useEffect(() => {
    if (!psychologistId || !psychologistName) {
      navigate('/psychologistLogin', { replace: true });
      return;
    }

    const fetchAppointments = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/appointments?psychologistId=${psychologistId}`);
        setAppointments(response.data.appointments);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching appointments:", err);
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [psychologistId, psychologistName, navigate]);

  useEffect(() => {
    const fetchUsernames = async () => {
      const userIds = appointments.map(appointment => appointment.userId);
      const uniqueUserIds = [...new Set(userIds)];
      if (uniqueUserIds.length > 0) {
        try {
          const response = await axios.get(`http://localhost:3000/api/users?_ids=${uniqueUserIds.join(',')}`);
          setUsers(response.data);
        } catch (err) {
          setError("Error fetching usernames.");
          console.error(err);
        }
      }
    };
    if (appointments.length > 0) {
      fetchUsernames();
    }
  }, [appointments]);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="appointments-container">
      <style>
        {`
          body, html {
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
          }
          .appointments-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            min-height: 100vh;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            padding: 2rem;
            margin-bottom: 80px;
            z-index: 1;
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
            left: 20px;
            animation: slideInLeft 0.8s ease-out;
          }
          .back-button:hover {
            transform: scale(1.1);
            background-color: #e7f6e7;
          }
          h1 {
            color: #333;
            font-size: 2em;
            margin-bottom: 20px;
            font-family: 'Poppins', arial-black;
            margin-bottom: 40px;
          }
          .appointments-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 60px;
            width: 100%;
            max-width: 800px;
            justify-content: center;
          }
          .appointment-card {
            background: linear-gradient(135deg, #E6E6FA, #ffffff);
            border: 2px solid #4CAF50;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
            width: 100%;
            max-width: 250px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
          }
          .appointment-card h3 {
            margin: 0;
            font-size: 1.4em;
            color: #333;
          }
          .appointment-card p {
            color: #555;
            margin: 8px 0;
          }

          p {
            font-family: 'Poppins', arial-black;
            text-align: center;
          }

          .no-appointments{
            background: linear-gradient(135deg, #E6E6FA, #ffffff);
            border: 2px solid #4CAF50;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            padding: 20px;
            width: 100%;
            max-width: 250px;           
            flex-direction: column;
            align-items: flex-start;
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

        `}
      </style>

      <div className="back-button" onClick={() => handleNavigate('/psychologistDashboard', { psychologistName, psychologistId })}>
        Back
      </div>
      <h1>Appointments for {psychologistName}</h1>
      {appointments.length > 0 ? (
        <div className="appointments-grid">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="appointment-card">
              <h3>{appointment.date} at {appointment.time}</h3>
              <p>User: {users[appointment.userId] || 'Loading...'}</p>
              <p>Mode: {appointment.mode}</p>
              <p>Comments: {appointment.comments || 'No comments'}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-appointments">
          <p>No Appointments Yet!</p>
        </div>
      )}
    </div>
  );
};

export default PsychologistAppointments;
