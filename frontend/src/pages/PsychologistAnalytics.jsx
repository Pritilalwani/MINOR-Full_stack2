import React, {useEffect} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const PsychologistAnalytics = () => {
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

  const analyticsData = {
    totalAppointments: 120,
    satisfactionScore: 4.8,
    avgSessionDuration: 45,
    newPatients: 35,
    returningPatients: 85,
  };

  return (
    <>
      <style>
        {`
          body, html {
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
          }
          .analytics-container {
            max-width: 800px;
            margin: 80px auto;
            padding: 40px;
            background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
            font-family: 'Arial', sans-serif;
            color: #333;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .analytics-heading {
            font-size: 32px;
            font-weight: bold;
            color: #2b3e50;
            margin-bottom: 25px;
            animation: fadeIn 0.8s ease-out;
          }

          .analytics-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            justify-content: space-around;
          }

          .analytics-card {
            flex: 1 1 45%;
            min-width: 200px;
            padding: 20px;
            background: linear-gradient(135deg, #E6E6FA, #f0f9ff);
            border-radius: 10px;
            text-align: center;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s, box-shadow 0.2s;
            border: 1px solid #e0f3ff;
          }

          .analytics-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 25px rgba(0, 0, 0, 0.2);
            background: linear-gradient(135deg, #cfe9ff, #f0f9ff);
          }

          .analytics-title {
            font-size: 22px;
            font-weight: 600;
            color: #345678;
            margin-bottom: 10px;
          }

          .analytics-value {
            font-size: 36px;
            font-weight: bold;
            color: #1e3a5f;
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

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <div className="back-button" onClick={() => handleNavigate('/psychologistDashboard', { psychologistName, psychologistId })}>
        Back
      </div>
      <div className="analytics-container">
        <h2 className="analytics-heading">Psychologist Analytics</h2>
        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="analytics-title">Total Appointments</div>
            <div className="analytics-value">{analyticsData.totalAppointments}</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-title">Patient Satisfaction</div>
            <div className="analytics-value">{analyticsData.satisfactionScore} / 5</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-title">Avg. Session Duration</div>
            <div className="analytics-value">{analyticsData.avgSessionDuration} mins</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-title">New Patients</div>
            <div className="analytics-value">{analyticsData.newPatients}</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-title">Returning Patients</div>
            <div className="analytics-value">{analyticsData.returningPatients}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PsychologistAnalytics;
