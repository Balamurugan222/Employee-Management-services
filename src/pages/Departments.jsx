
import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  Pencil,
  Trash2,
  Users,
  X,
} from "lucide-react";

import "./ManagementPages.css";

const initialDepartments = [
  { id: 1, name: "IT", description: "Technology and development", manager: "Arun Kumar" },
  { id: 2, name: "HR", description: "Human resource management", manager: "Priya Sharma" },
  { id: 3, name: "Finance", description: "Finance and accounting", manager: "Rahul Kumar" },
  { id: 4, name: "Marketing", description: "Marketing and promotions", manager: "Sneha Raj" },
  { id: 5, name: "Sales", description: "Sales and customer relations", manager: "Vijay Anand" },
];

const Departments = () => {
  const [departments, setDepartments] = useState(() => {
    const saved = localStorage.getItem("departments");
    return saved ? JSON.parse(saved) : initialDepartments;
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    manager: "",
  });

  const saveDepartments = (updated) => {
    setDepartments(updated);
    localStorage.setItem("departments", JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    const duplicate = departments.some(
      (department) =>
        department.name.toLowerCase() === formData.name.trim().toLowerCase() &&
        department.id !== editingId
    );

    if (duplicate) {
      alert("This department already exists.");
      return;
    }

    let updated;

    if (editingId !== null) {
      updated = departments.map((department) =>
        department.id === editingId
          ? { ...department, ...formData, name: formData.name.trim() }
          : department
      );
    } else {
      updated = [
        ...departments,
        {
          id: Date.now(),
          ...formData,
          name: formData.name.trim(),
        },
      ];
    }

    saveDepartments(updated);
    closeForm();
  };

  const handleEdit = (department) => {
    setFormData({
      name: department.name,
      description: department.description,
      manager: department.manager,
    });

    setEditingId(department.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this department?")) {
      return;
    }

    saveDepartments(
      departments.filter((department) => department.id !== id)
    );
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: "", description: "", manager: "" });
  };

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.manager}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const employees = JSON.parse(localStorage.getItem("employees") || "[]");

  const getEmployeeCount = (departmentName) =>
    employees.filter(
      (employee) => employee.department === departmentName
    ).length;

  return (
    <div className="management-page">

      <div className="management-header">
        <div>
          <h1>Departments</h1>
          <p>Manage your organization's departments.</p>
        </div>

        <button className="primary-btn" onClick={() => setShowForm(true)}>
          <Plus size={18} />
          Add Department
        </button>
      </div>

      <div className="management-stats">
        <div className="management-stat-card">
          <Building2 size={23} />
          <div>
            <span>Total Departments</span>
            <h2>{departments.length}</h2>
          </div>
        </div>

        <div className="management-stat-card">
          <Users size={23} />
          <div>
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>
      </div>

      <div className="management-card">

        <div className="management-card-header">
          <div>
            <h2>All Departments</h2>
            <p>Department information and management</p>
          </div>

          <div className="management-search">
            <Search size={17} />
            <input
              placeholder="Search departments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>DEPARTMENT</th>
                <th>DESCRIPTION</th>
                <th>MANAGER</th>
                <th>EMPLOYEES</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td>
                      <div className="department-name">
                        <div className="department-icon">
                          <Building2 size={18} />
                        </div>
                        <strong>{department.name}</strong>
                      </div>
                    </td>

                    <td>{department.description}</td>
                    <td>{department.manager || "Not assigned"}</td>
                    <td>{getEmployeeCount(department.name)}</td>

                    <td>
                      <div className="management-actions">
                        <button
                          className="action-btn edit"
                          title="Edit"
                          onClick={() => handleEdit(department)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="action-btn delete"
                          title="Delete"
                          onClick={() => handleDelete(department.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay">
          <form className="management-modal" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h2>{editingId ? "Edit Department" : "Add Department"}</h2>
              <button type="button" className="close-btn" onClick={closeForm}>
                <X size={20} />
              </button>
            </div>

            <label>Department Name *</label>
            <input
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter department name"
            />

            <label>Description</label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter department description"
            />

            <label>Department Manager</label>
            <input
              value={formData.manager}
              onChange={(e) =>
                setFormData({ ...formData, manager: e.target.value })
              }
              placeholder="Enter manager name"
            />

            <div className="modal-actions">
              <button type="button" className="secondary-btn" onClick={closeForm}>
                Cancel
              </button>
              <button type="submit" className="primary-btn">
                {editingId ? "Update Department" : "Save Department"}
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default Departments;
