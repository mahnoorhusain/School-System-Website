import { useState } from "react";

export default function TeacherList({ teachers, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState("");

  // Delete confirmation
  const handleDelete = (index) => {
    const confirmed = window.confirm("Are you sure you want to delete this teacher?");
    if (confirmed) {
      onDelete(index);
    }
  };

  // Filter teachers by name, email, or department
  const filteredTeachers = teachers.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h2 className="text-primary mb-4 text-center">Teacher Records</h2>

      {/* Search */}
      <div className="mb-3 d-flex justify-content-center">
        <input
          type="text"
          placeholder="Search by name, email, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="form-control w-50"
        />
      </div>

      {/* No Results */}
      {filteredTeachers.length === 0 ? (
        <div className="text-center text-muted py-5">
          <p className="display-6">📄</p>
          <p className="fs-5">No matching records found</p>
          <p className="small">Try adjusting your search or adding new teachers.</p>
        </div>
      ) : (
        <div className="table-responsive">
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
              {filteredTeachers.map((t, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{t.name}</td>
                  <td>{t.email}</td>
                  <td>{t.department}</td>
                  <td>{t.contact}</td>
                  <td className="text-center">
                    <button
                      onClick={() => onEdit(index)}
                      className="btn btn-warning btn-sm me-2"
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
