import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, FileText, Calendar, LogOut, Download, Clock, Video, Users } from 'lucide-react';
import './Portal.css';

const Portal = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
    }
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  }

  return (
    <div className="portal-page section-padding">
      <div className="container">
        <div className="portal-header">
          <div>
            <h1 className="portal-title">Student Portal</h1>
            <p className="portal-subtitle">Welcome back, {currentUser.email}</p>
          </div>
          <button onClick={handleLogout} className="btn-secondary logout-btn">
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="portal-dashboard">
          {/* Quick Actions */}
          <div className="dashboard-grid">
            <div className="dashboard-card glass-panel">
              <div className="card-icon-header">
                <Video className="text-gradient" size={28} />
              </div>
              <h3>Video Lectures</h3>
              <p>Access recorded sessions and premium video courses.</p>
              <button className="text-link">Watch Now &rarr;</button>
            </div>

            <div className="dashboard-card glass-panel">
              <div className="card-icon-header">
                <Users className="text-gradient" size={28} />
              </div>
              <h3>My Batches</h3>
              <p>View your enrolled batches, peers, and specific resources.</p>
              <button className="text-link">View Batches &rarr;</button>
            </div>

            <div className="dashboard-card glass-panel">
              <div className="card-icon-header">
                <BookOpen className="text-gradient" size={28} />
              </div>
              <h3>Study Materials</h3>
              <p>Access latest ICSE/CBSE notes and assignments.</p>
              <button className="text-link">View Materials &rarr;</button>
            </div>

            <div className="dashboard-card glass-panel">
              <div className="card-icon-header">
                <FileText className="text-gradient" size={28} />
              </div>
              <h3>Mock Tests</h3>
              <p>Take online chapter-wise mock tests.</p>
              <button className="text-link">Start Test &rarr;</button>
            </div>

            <div className="dashboard-card glass-panel">
              <div className="card-icon-header">
                <Calendar className="text-gradient" size={28} />
              </div>
              <h3>Class Schedule</h3>
              <p>View your upcoming batch timings.</p>
              <button className="text-link">View Schedule &rarr;</button>
            </div>
          </div>

          {/* Recent Activity / Announcements */}
          <div className="portal-content-grid">
            <div className="portal-section glass-panel">
              <h3>Recent Announcements</h3>
              <ul className="announcement-list">
                <li>
                  <div className="announcement-date">Today</div>
                  <div className="announcement-text">Class 10 Physics extra doubt-clearing session scheduled for 4 PM.</div>
                </li>
                <li>
                  <div className="announcement-date">Yesterday</div>
                  <div className="announcement-text">Mathematics Chapter 4 Mock Test results are now published.</div>
                </li>
                <li>
                  <div className="announcement-date">Oct 12</div>
                  <div className="announcement-text">New biology assignments uploaded. Due by Friday.</div>
                </li>
              </ul>
            </div>

            <div className="portal-section glass-panel">
              <h3>Upcoming Deadlines</h3>
              <ul className="deadline-list">
                <li>
                  <Clock size={16} className="text-muted" />
                  <div className="deadline-info">
                    <h4>Chemistry Practical Record</h4>
                    <p>Due in 2 days</p>
                  </div>
                </li>
                <li>
                  <Clock size={16} className="text-muted" />
                  <div className="deadline-info">
                    <h4>Math Assignment 3</h4>
                    <p>Due next week</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portal;
