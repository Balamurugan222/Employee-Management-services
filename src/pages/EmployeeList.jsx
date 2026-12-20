
import React, { useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Filter,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import "./EmployeeList.css";

const initialEmployees = [
  {
    id: "EMP001",
    name: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "9876543210",
    department: "IT",
    position: "Software Developer",
    joiningDate: "2025-01-15",
    status: "Active",
  },
  {
    id: "EMP002",
    name: "Priya Sharma",
    email: "priya@gmail.com",
    phone: "9876543211",
    department: "HR",
    position: "HR Manager",
    joiningDate: "2024-11-10",
    status: "Active",
  },
  {
    id: "EMP003",
    name: "Rahul Kumar",
    email: "rahul@gmail.com",
    phone: "9876543212",
    department: "Finance",
    position: "Accountant",
    joiningDate: "2024-08-20",
    status: "Inactive",
  },
  {
    id: "EMP004",
    name: "Sneha Raj",
    email: "sneha@gmail.com",
    phone: "9876543213",
    department: "Marketing",
    position: "Marketing Executive",
    joiningDate: "2025-03-05",
    status: "Active",
  },
  {
    id: "EMP005",
    name: "Vijay Anand",
    email: "vijay@gmail.com",
    phone: "9876543214",
    department: "IT",
    position: "Backend Developer",
    joiningDate: "2025-02-12",
    status: "Active",
  },
  {
    id: "EMP006",
    name: "Divya Kumar",
    email: "divya@gmail.com",
    phone: "9876543215",
    department: "HR",
    position: "HR Executive",
    joiningDate: "2024-09-18",
    status: "Inactive",
  },
];

const EmployeeList = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");

  const departments = [
    "All",
    "IT",
    "HR",
    "Finance",
    "Marketing",
  ];

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchValue) ||
      employee.id.toLowerCase().includes(searchValue) ||
      employee.email.toLowerCase().includes(searchValue);

    const matchesDepartment =
      department === "All" || employee.department === department;

    const matchesStatus =
      status === "All" || employee.status === status;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {
      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    }
  };

  const handleView = (employee) => {
    alert(
      `Employee: ${employee.name}\nEmail: ${employee.email}\nDepartment: ${employee.department}`
    );
  };

  const handleEdit = (employee) => {
    navigate(`/edit-employee/${employee.id}`, {
      state: { employee },
    });
  };

  return (
    <div className="employee-page">

      {/* Header */}
      <div className="employee-page-header">
        <div>
          <h1>Employees</h1>
          <p>Manage and monitor your organization's employees.</p>
        </div>

        <button
          className="add-employee-btn"
          onClick={() => navigate("/add-employee")}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {/* Summary Cards */}
      <div className="employee-summary">

        <div className="employee-summary-card">
          <div className="summary-icon blue">
            <Users size={22} />
          </div>
          <div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="employee-summary-card">
          <div className="summary-icon green">
            <Users size={22} />
          </div>
          <div>
            <p>Active Employees</p>
            <h2>
              {employees.filter((e) => e.status === "Active").length}
            </h2>
          </div>
        </div>

        <div className="employee-summary-card">
          <div className="summary-icon red">
            <Users size={22} />
          </div>
          <div>
            <p>Inactive Employees</p>
            <h2>
              {employees.filter((e) => e.status === "Inactive").length}
            </h2>
          </div>
        </div>

      </div>

      {/* Employee Table Card */}
      <div className="employee-table-card">

        <div className="employee-table-heading">
          <div>
            <h2>All Employees</h2>
            <p>View and manage employee information</p>
          </div>

          <span className="employee-count">
            {filteredEmployees.length} Employees
          </span>
        </div>

        {/* Search and Filters */}
        <div className="employee-filters">

          <div className="employee-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name, ID or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-select">
            <Filter size={17} />

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Departments" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

        </div>

        {/* Table */}
        <div className="employee-table-wrapper">
          <table className="employee-list-table">

            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>EMPLOYEE ID</th>
                <th>DEPARTMENT</th>
                <th>POSITION</th>
                <th>JOINING DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>

                    <td>
                      <div className="employee-name-cell">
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

                    <td>{employee.position}</td>

                    <td>{employee.joiningDate}</td>

                    <td>
                      <span
                        className={`employee-status ${
                          employee.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">

                        <button
                          className="action-btn view"
                          title="View"
                          onClick={() => handleView(employee)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          className="action-btn edit"
                          title="Edit"
                          onClick={() => handleEdit(employee)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          className="action-btn delete"
                          title="Delete"
                          onClick={() => handleDelete(employee.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="no-employees">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Pagination Display */}
        <div className="employee-pagination">
          <p>
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>

          <div className="pagination-buttons">
            <button disabled>
              <ChevronLeft size={17} />
            </button>

            <button className="current-page">1</button>

            <button disabled>
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default EmployeeList;
