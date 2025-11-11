import { useState } from "react";

export default function StudentList({ students, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      onDelete(index);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.roll.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-4 p-4 bg-white rounded shadow border">
      {/* Header & Search */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-3 gap-3">
        <h2 className="text-primary fw-bold text-center text-md-start">Student Records</h2>

        <input
          type="text"
          placeholder="Search by name or roll number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control w-100 w-md-50"
        />
      </div>

      {/* No Results */}
      {filteredStudents.length === 0 ? (
        <div className="text-center py-4 text-secondary">
          <div className="display-4 mb-2">📄</div>
          <p className="fw-medium">No matching records found</p>
          <p className="text-muted mt-1">Try adjusting your search or adding new students.</p>
        </div>
      ) : (
        /* Student Table */
        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle mb-0">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Roll No</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Contact</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((s, index) => (
                <tr key={index}>
                  <td className="text-center fw-medium">{index + 1}</td>
                  <td>{s.name}</td>
                  <td>{s.roll}</td>
                  <td>{s.department}</td>
                  <td>{s.semester}</td>
                  <td>{s.contact}</td>
                  <td className="text-center">
                    <button
                      onClick={() => onEdit(index)}
                      className="btn btn-warning btn-sm me-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
