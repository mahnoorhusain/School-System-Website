import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function TeacherForm({ onAdd, onEdit, editIndex, editData }) {
  const [teacher, setTeacher] = useState({
    name: "",
    email: "",
    department: "",
    contact: "",
  });

  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (editData) setTeacher(editData);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeacher({ ...teacher, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!teacher.name || !teacher.email || !teacher.department) {
      alert("Please fill out all required fields!");
      return;
    }

    if (editIndex !== null && editIndex !== undefined) {
      onEdit(editIndex, teacher);
      setSuccess("✅ Teacher updated successfully!");
    } else {
      onAdd(teacher);
      setSuccess("✅ Teacher added successfully!");
    }

    setTeacher({
      name: "",
      email: "",
      department: "",
      contact: "",
    });

    setTimeout(() => {
      setSuccess("");
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h2 className="text-center text-primary mb-4">
          {editIndex !== null && editIndex !== undefined ? "Edit Teacher" : "Add New Teacher"}
        </h2>

        {success && <div className="alert alert-success text-center">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              value={teacher.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              value={teacher.email}
              onChange={handleChange}
              placeholder="Email"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="department"
              value={teacher.department}
              onChange={handleChange}
              placeholder="Department"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="contact"
              value={teacher.contact}
              onChange={handleChange}
              placeholder="Contact Number"
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            {editIndex !== null && editIndex !== undefined ? "Update Teacher" : "Add Teacher"}
          </button>
        </form>
      </div>
    </div>
  );
}
