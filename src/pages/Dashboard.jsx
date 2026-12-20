import React from "react";
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  TrendingUp,
  MoreHorizontal,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./Dashboard.css";

const Dashboard = () => {
  const statistics = [
    {
      title: "Total Employees",
      value: "248",
      change: "+12%",
      icon: Users,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Active Employees",
      value: "220",
      change: "+8%",
      icon: UserCheck,
      color: "#16a34a",
      bg: "#f0fdf4",
    },
    {
      title: "Inactive Employees",
      value: "28",
      change: "-3%",
      icon: UserX,
      color: "#dc2626",
      bg: "#fef2f2",
    },
    {
      title: "Departments",
      value: "8",
      change: "+2",
      icon: Building2,
      color: "#9333ea",
      bg: "#faf5ff",
    },
  ];

  const employeeData = [
    { month: "Jan", employees: 180 },
    { month: "Feb", employees: 190 },
    { month: "Mar", employees: 195 },
    { month: "Apr", employees: 210 },
    { month: "May", employees: 220 },
    { month: "Jun", employees: 248 },
  ];

  const departmentData = [
    { name: "IT", value: 90 },
    { name: "HR", value: 25 },
    { name: "Finance", value: 40 },
    { name: "Sales", value: 55 },
    { name: "Marketing", value: 38 },
  ];

  const COLORS = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#9333ea",
    "#ec4899",
  ];

  const recentEmployees = [
    {
      id: "EMP001",
      name: "Arun Kumar",
      email: "arun@gmail.com",
      department: "IT",
      position: "Software Developer",
      status: "Active",
    },
    {
      id: "EMP002",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      department: "HR",
      position: "HR Manager",
      status: "Active",
    },
    {
      id: "EMP003",
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      department: "Finance",
      position: "Accountant",
      status: "Inactive",
    },
    {
      id: "EMP004",
      name: "Sneha Raj",
      email: "sneha@gmail.com",
      department: "Marketing",
      position: "Marketing Executive",
      status: "Active",
    },
  ];

  return (
    <div className="dashboard">

      {/* Page Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening with your employees.</p>
        </div>

        <button className="date-button">
          <TrendingUp size={17} />
          Employee Overview
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div className="stat-top">
                <div
                  className="stat-icon"
                  style={{
                    color: item.color,
                    background: item.bg,
                  }}
                >
                  <Icon size={23} />
                </div>

                <MoreHorizontal size={20} color="#9ca3af" />
              </div>

              <h3>{item.title}</h3>

              <div className="stat-bottom">
                <h2>{item.value}</h2>
                <span className="stat-change">{item.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="charts-grid">

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Employee Growth</h2>
              <p>Employee statistics over the last six months</p>
            </div>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={employeeData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e5e7eb"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />

                <Bar
                  dataKey="employees"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Department Distribution</h2>
              <p>Employees by department</p>
            </div>
          </div>

          <div className="pie-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={55}
                  paddingAngle={3}
                >
                  {departmentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="department-legend">
            {departmentData.map((item, index) => (
              <div className="legend-item" key={item.name}>
                <span
                  className="legend-dot"
                  style={{ background: COLORS[index] }}
                />
                <span>{item.name}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Employees */}
      <div className="dashboard-card recent-employees">
        <div className="card-header">
          <div>
            <h2>Recent Employees</h2>
            <p>Recently added employees in your organization</p>
          </div>

          <button className="view-all-button">
            View All
          </button>
        </div>

        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Employee</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>

                  <td>
                    <div className="employee-info">
                      <div className="employee-avatar">
                        {employee.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{employee.name}</strong>
                        <small>{employee.email}</small>
                      </div>
                    </div>
                  </td>

                  <td>{employee.department}</td>
                  <td>{employee.position}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        employee.status === "Active"
                          ? "active"
                          : "inactive"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
