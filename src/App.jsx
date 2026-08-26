import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/layout/Preloader';
import Home from './pages/Home';
import About from './pages/About';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Campus from './pages/Campus';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Portal from './pages/Portal';
import Courses from './pages/Courses';
import StudyMaterial from './pages/StudyMaterial';
import TestSeries from './pages/TestSeries';
import Faculties from './pages/Faculties';
import Achievements from './pages/Achievements';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Preloader />
        <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/campus" element={<Campus />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/portal" element={<Portal />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/study-material" element={<StudyMaterial />} />
            <Route path="/test-series" element={<TestSeries />} />
            <Route path="/faculties" element={<Faculties />} />
            <Route path="/achievements" element={<Achievements />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
