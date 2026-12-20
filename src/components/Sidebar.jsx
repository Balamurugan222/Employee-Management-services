
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  CalendarCheck,
  Settings,
  LogOut,
  BriefcaseBusiness,
  ChevronLeft,
} from "lucide-react";

import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Employees",
      path: "/employees",
      icon: Users,
    },
    {
      name: "Add Employee",
      path: "/add-employee",
      icon: UserPlus,
    },
    {
      name: "Departments",
      path: "/departments",
      icon: Building2,
    },
    {
      name: "Attendance",
      path: "/attendance",
      icon: CalendarCheck,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      navigate("/login");
    }
  };

  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <BriefcaseBusiness size={25} />
        </div>

        <div className="logo-text">
          <h2>ESync</h2>
          <span>Employee Management</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                to={item.path}
                key={item.name}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">

        <div className="sidebar-help">
          <div className="help-icon">
            <BriefcaseBusiness size={20} />
          </div>

          <div>
            <h4>Need Help?</h4>
            <p>Contact administrator</p>
          </div>
        </div>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

        <div className="sidebar-version">
          <span>Employee Management System</span>
          <small>Version 1.0.0</small>
        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
