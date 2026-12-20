
import React, { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import "./Navbar.css";

const Navbar = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      window.location.href = "/login";
    }
  };

  return (
    <header className="navbar">

      {/* Search Section */}
      <div className="navbar-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search employees, departments..."
        />

        <span className="search-shortcut">Ctrl + K</span>
      </div>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Notifications */}
        <div className="navbar-notification-wrapper">
          <button
            className="navbar-icon-button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>

          {showNotifications && (
            <div className="navbar-dropdown notification-dropdown">
              <h3>Notifications</h3>

              <div className="notification-item">
                <span className="notification-indicator"></span>
                <div>
                  <strong>New employee added</strong>
                  <p>A new employee was added.</p>
                  <small>Recently</small>
                </div>
              </div>

              <div className="notification-item">
                <span className="notification-indicator"></span>
                <div>
                  <strong>Attendance update</strong>
                  <p>Employee attendance was updated.</p>
                  <small>Today</small>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile */}
        <div className="navbar-profile-wrapper">

          <button
            className="navbar-profile"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
          >
            <div className="admin-avatar">
              A
            </div>

            <div className="admin-info">
              <h4>Admin User</h4>
              <span>Administrator</span>
            </div>

            <ChevronDown size={17} />
          </button>

          {showProfile && (
            <div className="navbar-dropdown profile-dropdown">

              <div className="dropdown-user-info">
                <div className="admin-avatar">
                  A
                </div>

                <div>
                  <strong>Admin User</strong>
                  <p>admin@example.com</p>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item"
                onClick={() => setShowProfile(false)}
              >
                <User size={17} />
                My Profile
              </button>

              <button
                className="dropdown-item"
                onClick={() => setShowProfile(false)}
              >
                <Settings size={17} />
                Account Settings
              </button>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
