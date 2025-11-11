import { Link } from "react-router-dom";

export default function Home({ students }) {
  return (
    <div className="container mt-4 p-4 bg-white rounded shadow border">
      {/* Welcome Header */}
      <h1 className="text-primary fw-bold mb-3 text-center">
        Welcome to Student Management System
      </h1>
      <p className="text-secondary text-center mb-4">
        Manage student records efficiently — add, edit, or view details anytime.
      </p>

      {/* Summary Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card text-center text-primary bg-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-semibold">Total Students</h5>
              <p className="display-6 fw-bold">{students.length}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card text-center text-success bg-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-semibold">Active Records</h5>
              <p className="display-6 fw-bold">{students.length > 0 ? "Yes" : "No"}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card text-center text-warning bg-light shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-semibold">Last Added</h5>
              <p className="card-text fs-1">
                {students.length > 0 ? students[students.length - 1].name : "No records yet"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <h2 className="text-secondary fw-bold mb-3 text-center text-md-start">
        Recently Added Students
      </h2>

      {students.length === 0 ? (
        <p className="text-secondary text-center py-4">No students added yet. Start by adding a new record.</p>
      ) : (
        <ul className="list-group mb-3">
          {students.slice(-5).reverse().map((s, index) => (
            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
              <span className="fw-medium">{s.name} — <small className="text-muted">{s.roll}</small></span>
              <span className="text-muted">{s.department}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Go to Students Button */}
      <div className="text-center mt-3">
        <Link to="/students" className="btn btn-primary fw-semibold">
          View All Students
        </Link>
      </div>
    </div>
  );
}
