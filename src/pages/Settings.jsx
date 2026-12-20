
import React, { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Save,
  Settings as SettingsIcon,
  ShieldCheck,
} from "lucide-react";

import "./ManagementPages.css";

const Settings = () => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("adminProfile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "Admin User",
          email: "admin@example.com",
          phone: "",
          role: "Administrator",
        };
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    email: true,
    attendance: true,
    employeeUpdates: true,
  });

  const [message, setMessage] = useState("");

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleProfileSave = (e) => {
    e.preventDefault();

    if (!profile.name.trim() || !profile.email.trim()) {
      alert("Name and email are required.");
      return;
    }

    localStorage.setItem("adminProfile", JSON.stringify(profile));
    setMessage("Profile updated successfully!");

    setTimeout(() => setMessage(""), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (
      !password.current ||
      !password.newPassword ||
      !password.confirm
    ) {
      alert("Please fill in all password fields.");
      return;
    }

    if (password.newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      alert("New password and confirmation do not match.");
      return;
    }

    alert(
      "Password form validated. Actual password changes require backend authentication."
    );

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  const handleNotificationChange = (name) => {
    setNotifications((previous) => ({
      ...previous,
      [name]: !previous[name],
    }));
  };

  const handleNotificationSave = () => {
    localStorage.setItem(
      "adminNotifications",
      JSON.stringify(notifications)
    );

    alert("Notification preferences saved!");
  };

  return (
    <div className="management-page">

      <div className="management-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
      </div>

      {message && (
        <div className="settings-success">
          {message}
        </div>
      )}

      {/* Profile Settings */}

      <div className="management-card settings-card">

        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <User size={21} />
          </div>

          <div>
            <h2>Admin Profile</h2>
            <p>Update your personal account information.</p>
          </div>
        </div>

        <form onSubmit={handleProfileSave}>

          <div className="settings-profile-avatar">
            {profile.name.charAt(0).toUpperCase() || "A"}
          </div>

          <div className="settings-form-grid">

            <div className="form-group">
              <label>Full Name *</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>Role</label>
              <input
                value={profile.role}
                readOnly
                className="readonly-input"
              />
            </div>

          </div>

          <div className="settings-actions">
            <button type="submit" className="primary-btn">
              <Save size={17} />
              Save Profile
            </button>
          </div>

        </form>
      </div>

      {/* Password Settings */}

      <div className="management-card settings-card">

        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <Lock size={21} />
          </div>

          <div>
            <h2>Change Password</h2>
            <p>Update your account password.</p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange}>

          <div className="settings-form-grid">

            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={password.current}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    current: e.target.value,
                  })
                }
                placeholder="Enter current password"
              />
            </div>

            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPassword: e.target.value,
                  })
                }
                placeholder="Enter new password"
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    confirm: e.target.value,
                  })
                }
                placeholder="Confirm new password"
              />
            </div>

          </div>

          <div className="settings-actions">
            <button type="submit" className="primary-btn">
              <Lock size={17} />
              Update Password
            </button>
          </div>

        </form>
      </div>

      {/* Notification Settings */}

      <div className="management-card settings-card">

        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <Bell size={21} />
          </div>

          <div>
            <h2>Notification Preferences</h2>
            <p>Choose which notifications you want to receive.</p>
          </div>
        </div>

        <div className="settings-options">

          <div className="settings-option">
            <div>
              <strong>Email Notifications</strong>
              <p>Receive general updates through email.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.email}
              onChange={() => handleNotificationChange("email")}
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Attendance Notifications</strong>
              <p>Receive employee attendance updates.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.attendance}
              onChange={() => handleNotificationChange("attendance")}
            />
          </div>

          <div className="settings-option">
            <div>
              <strong>Employee Updates</strong>
              <p>Receive notifications when employee records change.</p>
            </div>

            <input
              type="checkbox"
              checked={notifications.employeeUpdates}
              onChange={() => handleNotificationChange("employeeUpdates")}
            />
          </div>

        </div>

        <div className="settings-actions">
          <button
            className="primary-btn"
            onClick={handleNotificationSave}
          >
            <Save size={17} />
            Save Preferences
          </button>
        </div>

      </div>

      {/* Application Information */}

      <div className="management-card settings-card">

        <div className="settings-section-heading">
          <div className="settings-section-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2>Application Information</h2>
            <p>Employee Management System details.</p>
          </div>
        </div>

        <div className="application-info">
          <div>
            <span>Application Name</span>
            <strong>Employee Management System</strong>
          </div>

          <div>
            <span>Version</span>
            <strong>1.0.0</strong>
          </div>

          <div>
            <span>Application Status</span>
            <strong className="application-status">Active</strong>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Settings;
