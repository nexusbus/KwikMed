import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ClinicRegistration from './pages/ClinicRegistration';
import ExamTracker from './pages/ExamTracker';
import PrescriptionManager from './pages/PrescriptionManager';
import SMSDashboard from './pages/SMSDashboard';
import PatientPortal from './pages/PatientPortal';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register-clinic" element={<ClinicRegistration />} />
          <Route path="/exams" element={<ExamTracker />} />
          <Route path="/prescriptions" element={<PrescriptionManager />} />
          <Route path="/sms-logs" element={<SMSDashboard />} />
          <Route path="/track-exam" element={<PatientPortal />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
