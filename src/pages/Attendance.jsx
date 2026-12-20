
import React, { useState } from "react";
import {
  CalendarCheck,
  Users,
  UserCheck,
  UserX,
  Search,
  Save,
} from "lucide-react";

import "./ManagementPages.css";

const Attendance = () => {
  const employees = JSON.parse(
    localStorage.getItem("employees") || "[]"
  );

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [search, setSearch] = useState("");

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem("attendance");
    return saved ? JSON.parse(saved) : {};
  });

  const dateAttendance = attendance[selectedDate] || {};

  const getStatus = (employeeId) =>
    dateAttendance[employeeId] || "Not Marked";

  const updateStatus = (employeeId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [selectedDate]: {
        ...(previous[selectedDate] || {}),
        [employeeId]: status,
      },
    }));
  };

  const handleSave = () => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
    alert("Attendance saved successfully!");
  };

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.id} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const presentCount = employees.filter(
    (employee) => getStatus(employee.id) === "Present"
  ).length;

  const absentCount = employees.filter(
    (employee) => getStatus(employee.id) === "Absent"
  ).length;

  const leaveCount = employees.filter(
    (employee) =>
      ["Leave", "Work From Home"].includes(getStatus(employee.id))
  ).length;

  const getStatusClass = (status) => {
    if (status === "Present") return "attendance-present";
    if (status === "Absent") return "attendance-absent";
    if (status === "Leave") return "attendance-leave";
    if (status === "Work From Home") return "attendance-wfh";
    return "attendance-unmarked";
  };

  return (
    <div className="management-page">

      <div className="management-header">
        <div>
          <h1>Attendance</h1>
          <p>Track and manage employee daily attendance.</p>
        </div>

        <button className="primary-btn" onClick={handleSave}>
          <Save size={18} />
          Save Attendance
        </button>
      </div>

      {/* Attendance Date */}

      <div className="attendance-date-card">
        <div>
          <CalendarCheck size={22} />
          <div>
            <h3>Attendance Date</h3>
            <p>Select a date to manage attendance.</p>
          </div>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          max={new Date().toISOString().split("T")[0]}
        />
      </div>

      {/* Summary Cards */}

      <div className="management-stats attendance-stats">

        <div className="management-stat-card">
          <Users size={23} />
          <div>
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="management-stat-card stat-green">
          <UserCheck size={23} />
          <div>
            <span>Present</span>
            <h2>{presentCount}</h2>
          </div>
        </div>

        <div className="management-stat-card stat-red">
          <UserX size={23} />
          <div>
            <span>Absent</span>
            <h2>{absentCount}</h2>
          </div>
        </div>

        <div className="management-stat-card stat-orange">
          <CalendarCheck size={23} />
          <div>
            <span>Leave / WFH</span>
            <h2>{leaveCount}</h2>
          </div>
        </div>

      </div>

      {/* Employee Attendance Table */}

      <div className="management-card">

        <div className="management-card-header">
          <div>
            <h2>Employee Attendance</h2>
            <p>Update attendance status for each employee.</p>
          </div>

          <div className="management-search">
            <Search size={17} />
            <input
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>EMPLOYEE ID</th>
                <th>DEPARTMENT</th>
                <th>ATTENDANCE STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => {
                  const status = getStatus(employee.id);

                  return (
                    <tr key={employee.id}>
                      <td>
                        <div className="department-name">
                          <div className="employee-list-avatar">
                            {employee.name.charAt(0)}
                          </div>
                          <div>
                            <strong>{employee.name}</strong>
                            <small>{employee.email}</small>
                          </div>
                        </div>
                      </td>

                      <td>{employee.id}</td>
                      <td>{employee.department}</td>

                      <td>
                        <select
                          className={`attendance-select ${getStatusClass(status)}`}
                          value={status}
                          onChange={(e) =>
                            updateStatus(employee.id, e.target.value)
                          }
                        >
                          <option value="Not Marked">Not Marked</option>
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                          <option value="Leave">Leave</option>
                          <option value="Work From Home">Work From Home</option>
                        </select>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No employees found. Add employees first.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="attendance-footer">
          <span>
            {Object.keys(dateAttendance).length} attendance records updated
          </span>

          <button className="primary-btn" onClick={handleSave}>
            <Save size={17} />
            Save Attendance
          </button>
        </div>

      </div>

    </div>
  );
};

export default Attendance;
