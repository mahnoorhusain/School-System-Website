import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center px-3">
      {/* Illustration / Emoji */}
      <div className="display-1 mb-3 animate__animated animate__bounce">🚫</div>

      {/* Message */}
      <h1 className="text-primary fw-bold mb-2">404 - Page Not Found</h1>
      <p className="text-secondary mb-3">
        Oops! The page you’re looking for doesn’t exist or may have been moved.
      </p>

      {/* Button */}
      <Link to="/" className="btn btn-primary fw-semibold">
        Go Back Home
      </Link>
    </div>
  );
}
