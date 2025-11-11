import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import TeacherForm from "./components/TeacherForm.jsx";
import TeacherList from "./components/TeacherList.jsx";
import NotFound from "./components/NotFound.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const addStudent = (student) => setStudents([...students, student]);
  const editStudent = (index, updated) => {
    const copy = [...students];
    copy[index] = updated;
    setStudents(copy);
  };
  const deleteStudent = (index) => {
    const copy = [...students];
    copy.splice(index, 1);
    setStudents(copy);
  };

  const addTeacher = (teacher) => setTeachers([...teachers, teacher]);
  const editTeacher = (index, updated) => {
    const copy = [...teachers];
    copy[index] = updated;
    setTeachers(copy);
  };
  const deleteTeacher = (index) => {
    const copy = [...teachers];
    copy.splice(index, 1);
    setTeachers(copy);
  };

  return (
    <Router>
      <Navbar />
      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home students={students} />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Dashboard
                  students={students}
                  teachers={teachers}
                  editStudent={editStudent}
                  deleteStudent={deleteStudent}
                  editTeacher={editTeacher}
                  deleteTeacher={deleteTeacher}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/add" element={<StudentForm onAdd={addStudent} />} />
          <Route
            path="/students"
            element={<StudentList students={students} onEdit={editStudent} onDelete={deleteStudent} />}
          />
          <Route path="/add-teacher" element={<TeacherForm onAdd={addTeacher} />} />
          <Route
            path="/teachers"
            element={<TeacherList teachers={teachers} onEdit={editTeacher} onDelete={deleteTeacher} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
