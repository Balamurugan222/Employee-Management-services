
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserPlus,
  User,
  Mail,
  Phone,
  Building2,
  BriefcaseBusiness,
  Calendar,
  IndianRupee,
  MapPin,
  ArrowLeft,
  Save,
} from "lucide-react";

import "./AddEmployee.css";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: `EMP${String(Date.now()).slice(-6)}`,
    name: "",
    email: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
    department: "",
    position: "",
    joiningDate: "",
    salary: "",
    status: "Active",
    address: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Employee name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }

    if (!formData.department) {
      newErrors.department = "Please select department";
    }

    if (!formData.position.trim()) {
      newErrors.position = "Designation is required";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate = "Joining date is required";
    }

    if (!formData.salary || Number(formData.salary) <= 0) {
      newErrors.salary = "Enter a valid salary";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (
      formData.dateOfBirth &&
      formData.dateOfBirth > new Date().toISOString().split("T")[0]
    ) {
      newErrors.dateOfBirth = "Date of birth cannot be in the future";
    }

    if (
      formData.joiningDate &&
      formData.joiningDate > new Date().toISOString().split("T")[0]
    ) {
      newErrors.joiningDate = "Joining date cannot be in the future";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const existingEmployees = JSON.parse(
      localStorage.getItem("employees") || "[]"
    );

    const emailExists = existingEmployees.some(
      (employee) =>
        employee.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (emailExists) {
      setErrors({
        email: "An employee with this email already exists",
      });
      return;
    }

    const newEmployee = {
      ...formData,
      salary: Number(formData.salary),
    };

    localStorage.setItem(
      "employees",
      JSON.stringify([...existingEmployees, newEmployee])
    );

    alert("Employee added successfully!");

    navigate("/employees");
  };

  const handleCancel = () => {
    navigate("/employees");
  };

  return (
    <div className="add-employee-page">

      {/* Page Header */}
      <div className="add-employee-header">
        <div>
          <button
            className="back-button"
            onClick={handleCancel}
          >
            <ArrowLeft size={17} />
            Back to Employees
          </button>

          <h1>Add Employee</h1>
          <p>Enter the employee information to register a new employee.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>

        {/* Personal Information */}
        <div className="employee-form-card">

          <div className="form-section-heading">
            <div className="form-section-icon">
              <User size={20} />
            </div>

            <div>
              <h2>Personal Information</h2>
              <p>Enter the employee's personal details.</p>
            </div>
          </div>

          <div className="employee-form-grid">

            <div className="form-group">
              <label>Employee ID</label>
              <input
                type="text"
                value={formData.id}
                readOnly
                className="readonly-input"
              />
            </div>

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <small className="form-error">{errors.name}</small>}
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <div className="input-with-icon">
                <Mail size={17} />
                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <small className="form-error">{errors.email}</small>}
            </div>

            <div className="form-group">
              <label>Phone Number *</label>
              <div className="input-with-icon">
                <Phone size={17} />
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                />
              </div>
              {errors.phone && <small className="form-error">{errors.phone}</small>}
            </div>

            <div className="form-group">
              <label>Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {errors.gender && <small className="form-error">{errors.gender}</small>}
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <div className="input-with-icon">
                <Calendar size={17} />
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>
              {errors.dateOfBirth && <small className="form-error">{errors.dateOfBirth}</small>}
            </div>

          </div>

          <div className="form-group full-width">
            <label>Address *</label>
            <div className="input-with-icon textarea-icon">
              <MapPin size={17} />
              <textarea
                name="address"
                placeholder="Enter employee address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
              />
            </div>
            {errors.address && <small className="form-error">{errors.address}</small>}
          </div>

        </div>

        {/* Employment Information */}
        <div className="employee-form-card">

          <div className="form-section-heading">
            <div className="form-section-icon">
              <BriefcaseBusiness size={20} />
            </div>

            <div>
              <h2>Employment Information</h2>
              <p>Enter the employee's job-related details.</p>
            </div>
          </div>

          <div className="employee-form-grid">

            <div className="form-group">
              <label>Department *</label>
              <div className="input-with-icon">
                <Building2 size={17} />
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>
              {errors.department && <small className="form-error">{errors.department}</small>}
            </div>

            <div className="form-group">
              <label>Designation *</label>
              <div className="input-with-icon">
                <BriefcaseBusiness size={17} />
                <input
                  type="text"
                  name="position"
                  placeholder="e.g. Software Developer"
                  value={formData.position}
                  onChange={handleChange}
                />
              </div>
              {errors.position && <small className="form-error">{errors.position}</small>}
            </div>

            <div className="form-group">
              <label>Joining Date *</label>
              <div className="input-with-icon">
                <Calendar size={17} />
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                />
              </div>
              {errors.joiningDate && <small className="form-error">{errors.joiningDate}</small>}
            </div>

            <div className="form-group">
              <label>Monthly Salary (₹) *</label>
              <div className="input-with-icon">
                <IndianRupee size={17} />
                <input
                  type="number"
                  name="salary"
                  placeholder="Enter monthly salary"
                  value={formData.salary}
                  onChange={handleChange}
                  min="1"
                />
              </div>
              {errors.salary && <small className="form-error">{errors.salary}</small>}
            </div>

            <div className="form-group">
              <label>Employee Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>

        </div>

        {/* Form Actions */}
        <div className="employee-form-actions">

          <button
            type="button"
            className="cancel-form-btn"
            onClick={handleCancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-employee-btn"
          >
            <Save size={17} />
            Save Employee
          </button>

        </div>

      </form>
    </div>
  );
};

export default AddEmployee;
