import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard({
  students,
  teachers,
  editStudent,
  deleteStudent,
  editTeacher,
  deleteTeacher,
}) {
  const navigate = useNavigate();
  const [studentList, setStudentList] = useState(students);
  const [teacherList, setTeacherList] = useState(teachers);

  const totalStudents = studentList.length;
  const appliedStudents = studentList.filter((s) => s.status === "applied").length;
  const acceptedStudents = studentList.filter((s) => s.status === "accepted").length;

  // Update student status
  const handleStatusChange = (index, newStatus) => {
    const copy = [...studentList];
    copy[index].status = newStatus;
    setStudentList(copy);
  };

  const handleStudentDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      deleteStudent(index);
      const copy = [...studentList];
      copy.splice(index, 1);
      setStudentList(copy);
    }
  };

  const handleTeacherDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      deleteTeacher(index);
      const copy = [...teacherList];
      copy.splice(index, 1);
      setTeacherList(copy);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center text-primary mb-4">Admin Dashboard</h1>

      {/* Summary */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Total Students</h5>
            <p className="fs-3">{totalStudents}</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Applied Students</h5>
            <p className="fs-3">{appliedStudents}</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Accepted Students</h5>
            <p className="fs-3">{acceptedStudents}</p>
          </div>
        </div>
      </div>

      {/* Teachers Table */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-primary mb-0">Teachers</h2>
        <button className="btn btn-success" onClick={() => navigate("/add-teacher")}>
          + Add New Teacher
        </button>
      </div>
      <div className="table-responsive mb-5">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Contact</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {teacherList.map((teacher, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{teacher.name}</td>
                <td>{teacher.email}</td>
                <td>{teacher.department}</td>
                <td>{teacher.contact}</td>
                <td className="text-center">
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                      editTeacher(i);
                      navigate("/add-teacher");
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleTeacherDelete(i)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Students Table */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-primary mb-0">Students</h2>
        <button className="btn btn-success" onClick={() => navigate("/add")}>
          + Add New Student
        </button>
      </div>
      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-primary">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Roll</th>
              <th>Department</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {studentList.map((student, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{student.name}</td>
                <td>{student.roll}</td>
                <td>{student.department}</td>
                <td>
                  <select
                    className="form-select"
                    value={student.status}
                    onChange={(e) => handleStatusChange(i, e.target.value)}
                  >
                    <option value="applied">Applied</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="text-center">
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                      editStudent(i);
                      navigate("/add");
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleStudentDelete(i)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
