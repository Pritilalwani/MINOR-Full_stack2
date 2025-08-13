import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const PsychologistDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { psychologistName, psychologistId } = location.state || {};

    const handleNavigate = (path, state = {}) => {
        navigate(path, { state });
    };

    useEffect(() => {
        if (!psychologistName) {
            navigate('/psychologistLogin', { state: null, replace: true });
        }
    }, [psychologistName, navigate]);

    const handleLogOut = () => {
        navigate('/', { state: null, replace: true });
    };

    if (!psychologistName) {
        return null;
    }

    return (
        <div className='page-wrapper'>
            <div className="dashboard-container">
                <style>
                    {`
                    body, html {
                      overflow: hidden;
                      background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
                    }

                    .page-wrapper {
                        position: relative;
                        overflow: hidden;
                    }

                    .dashboard-container {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        height: 60vh;
                        color: #333;
                        padding: 20px;
                        position: relative;
                        z-index: 1;
                    }

                    .log-out {
                        margin-top: 20px;
                        margin-bottom: 20px;
                        font-size: 1.1rem;
                        padding: 10px 20px;
                        border: 3px solid #F0F8FF;
                        border-radius: 5px;
                        background-color: #007bff;
                        cursor: pointer;
                        color: #F0F8FF;
                        font-weight: bold;
                        z-index: 2;
                        transition: transform 0.3s ease, background-color 0.3s ease;
                    }

                    .log-out:hover {
                        transform: scale(1.1);
                        background-color: #F0F8FF;
                        color: #007bff;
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

                    .dashboard-header {
                        text-align: center;
                        margin-bottom: 20px;
                        position: relative;
                        z-index: 2;
                    }

                    .header-title {
                        font-size: 2.0rem;
                        color: #4A4E69;
                        font-family: 'Poppins', arial-black;
                        font-weight: 600;
                    }

                    .dashboard-sections {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: center;
                        gap: 20px;
                        width: 100%;
                        z-index: 2;
                    }

                    .dashboard-card {
                        background: linear-gradient(135deg, #E3FDFD, #FFE6FA);
                        width: 220px;
                        padding: 20px;
                        text-align: center;
                        border-radius: 12px;
                        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
                        transition: transform 0.3s ease, box-shadow 0.3s ease;
                        cursor: pointer;
                        position: relative;
                    }

                    .dashboard-card:hover {
                        transform: translateY(-8px);
                        box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
                    }

                    .card-title {
                        font-size: 1.5rem;
                        color: #007bff;
                        margin-bottom: 10px;
                        font-family: 'Roboto', sans-serif;
                    }

                    .card-text {
                        font-size: 1rem;
                        color: #666;
                        font-family: 'Open Sans', sans-serif;
                    }

                    /* Decorative animated icons */
                    .card-icon {
                        font-size: 3rem;
                        color: #6c63ff;
                        margin-bottom: 10px;
                        animation: icon-bounce 1.5s ease-in-out infinite;
                    }

                    @keyframes icon-bounce {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-8px); }
                    }
                `}
                </style>

                <div className="floating-bubbles">
                    <div className="bubble"></div>
                    <div className="bubble"></div>
                    <div className="bubble"></div>
                    <div className="bubble"></div>
                </div>

                <header className="dashboard-header">
                    <h1 className="header-title">Psychologist Dashboard: Manage Your Practice with Ease</h1>
                </header>

                <div className="dashboard-sections">
                    <div className="dashboard-card" onClick={() => handleNavigate('/psychologistAppointments', { psychologistName, psychologistId })}>
                        <div className="card-icon">📅</div>
                        <h2 className="card-title">Appointments</h2>
                        <p className="card-text">View and manage your appointments</p>
                    </div>

                    <div className="dashboard-card" onClick={() => handleNavigate('/psychologistProfile', { psychologistName, psychologistId })}>
                        <div className="card-icon">👤</div>
                        <h2 className="card-title">Profile</h2>
                        <p className="card-text">Update your profile and availability</p>
                    </div>

                    <div className="dashboard-card" onClick={() => handleNavigate('/psychologistMessages', { psychologistName, psychologistId })}>
                        <div className="card-icon">💬</div>
                        <h2 className="card-title">Messages</h2>
                        <p className="card-text">Check your messages and notifications</p>
                    </div>

                    <div className="dashboard-card" onClick={() => handleNavigate('/psychologistAnalytics', { psychologistName, psychologistId })}>
                        <div className="card-icon">📈</div>
                        <h2 className="card-title">Analytics</h2>
                        <p className="card-text">View your performance and client stats</p>
                    </div>
                </div>
            </div>
            <div style={{alignItems:"center", display: 'flex', justifyContent: 'center'}}>
                <button className='log-out' onClick={handleLogOut}> Log Out</button>
            </div>
        </div>
    );
};

export default PsychologistDashboard;
