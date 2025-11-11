export default function Footer() {
  return (
    <footer className="bg-primary text-white py-4 mt-4 shadow">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center text-md-start">
        {/* Left Side */}
        <p className="mb-2 mb-md-0 small">
          © {new Date().getFullYear()} Student Management System. All rights reserved.
        </p>

        {/* Right Side */}
        <p className="small">
          Developed by <strong>Mahnoor Husain</strong> 
        </p>
      </div>
    </footer>
  );
}
