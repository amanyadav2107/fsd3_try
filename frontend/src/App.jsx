import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SubmitComplaint from './pages/SubmitComplaint';
import Complaints from './pages/Complaints';
import ComplaintDetails from './pages/ComplaintDetails';

const STUDENT_NAME = 'Aman Yadav';
const STUDENT_ROLL_NUMBER = '2500320100164';

function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            Campus Facility Complaint Management System &copy;{' '}
            {new Date().getFullYear()}
          </div>
          <div className="footer-student">
            <span className="footer-pill">
              Name: <strong>{STUDENT_NAME}</strong>
            </span>
            <span className="footer-pill">
              Roll No: <strong>{STUDENT_ROLL_NUMBER}</strong>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
