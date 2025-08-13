import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Forgotpassword from './pages/Forgotpassword';
import Home from './pages/Home';
import UserLogin from './pages/UserLogin';
import UserRegister from './pages/UserRegister';
import Questionnaire from './pages/Questionnaire';
import Recommendations from './pages/Recommendations';
import Help from './pages/Help';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Footer from './components/Footer';
import PsychologistDetail from './pages/PsychologistDetail';
import Offline from './pages/Offline';
import Online from './pages/Online';
import LoginChoice from './pages/LoginChoice';
import Confirmation from './pages/Confirmation';
import RegisterChoice from './pages/RegisterChoice';
import PsychologistRegister from './pages/PsychologistRegister';
import PsychologistLogin from './pages/PsychologistLogin';
import Forgot from './pages/Forgot';
import PsychologistDashboard from './pages/PsychologistDashboard';
import PsychologistHelp from './pages/PsychologistHelp';
import PsychologistAppointments from './pages/PsychologistAppointments';
import PsychologistsProfile from './pages/PsychologistProfile';
import PsychologistMessages from './pages/PsychologistMessages';
import PsychologistAnalytics from './pages/PsychologistAnalytics';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/forgotpassword" element={<Forgotpassword />} />
        <Route path="/userLogin" element={<UserLogin />} />
        <Route path="/userRegister" element={<UserRegister />} />
        <Route path="/questionnaire" element={<Questionnaire />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/help" element={<Help />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/psychologist" element={<PsychologistDetail />} /> {/* PsychologistDetail route */}
        <Route path="/online" element={<Online />} />
        <Route path="/offline" element={<Offline />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/registerChoice" element={<RegisterChoice />} />
        <Route path="/psychologistRegister" element={<PsychologistRegister />} />
        <Route path="/loginChoice" element={<LoginChoice />} />
        <Route path="/psychologistLogin" element={<PsychologistLogin />} />
        <Route path="/Forgot" element={<Forgot />} />
        <Route path="/psychologistDashboard" element={<PsychologistDashboard />} />
        <Route path="/psychologistHelp" element={<PsychologistHelp />} />
        <Route path='/psychologistAppointments' element={<PsychologistAppointments />} />
        <Route path='/psychologistProfile' element={<PsychologistsProfile />} />
        <Route path='/psychologistMessages' element={<PsychologistMessages/>} />
        <Route path='/psychologistAnalytics' element={<PsychologistAnalytics/>} />
        <Route path='/aboutUs' element={<AboutUs/>} />
        <Route path='/services' element={<Services/>} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;