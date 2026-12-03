
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import StudentProfile from "./pages/StudentProfile";
import Courses from "./pages/Courses";
import Reports from "./pages/Reports";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Page Content */}
        <main className="main-content">
          <Routes>

            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Student Pages */}
            <Route path="/students" element={<Students />} />

            <Route path="/students/add" element={<AddStudent />} />

            <Route
  path="/students/edit/:studentId"
  element={<AddStudent />}
/>

            <Route
              path="/students/:studentId"
              element={<StudentProfile />}
            />

            {/* Other Pages */}
            <Route path="/courses" element={<Courses />} />

            <Route path="/reports" element={<Reports />} />

            {/* Unknown URL */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;
