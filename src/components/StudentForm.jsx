import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function StudentForm({ onAdd, onEdit, editIndex, editData }) {
  const [student, setStudent] = useState({
    name: "",
    roll: "",
    department: "",
    semester: "",
    contact: "",
    status: "applied",
  });

  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (editData) setStudent(editData);
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!student.name || !student.roll || !student.department) {
      alert("Please fill out all required fields!");
      return;
    }

    if (editIndex !== null && editIndex !== undefined) {
      onEdit(editIndex, student);
      setSuccess("✅ Student updated successfully!");
    } else {
      onAdd(student);
      setSuccess("✅ Student added successfully!");
    }

    setStudent({
      name: "",
      roll: "",
      department: "",
      semester: "",
      contact: "",
      status: "applied",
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
          {editIndex !== null && editIndex !== undefined ? "Edit Student" : "Add New Student"}
        </h2>

        {success && <div className="alert alert-success text-center">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="roll"
              value={student.roll}
              onChange={handleChange}
              placeholder="Roll Number"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="department"
              value={student.department}
              onChange={handleChange}
              placeholder="Department"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="semester"
              value={student.semester}
              onChange={handleChange}
              placeholder="Semester"
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              name="contact"
              value={student.contact}
              onChange={handleChange}
              placeholder="Contact Number"
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            {editIndex !== null && editIndex !== undefined ? "Update Student" : "Add Student"}
          </button>
        </form>
      </div>
    </div>
  );
}
