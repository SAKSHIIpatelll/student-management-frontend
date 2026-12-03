
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2 className="logo">
        Student<span>Hub</span>
      </h2>

      <p className="menu-title">MENU</p>

      <nav className="sidebar-menu">

        <NavLink to="/" end className="menu-item">
          Dashboard
        </NavLink>

        <NavLink to="/students" end className="menu-item">
          All Students
        </NavLink>

        <NavLink to="/students/add" className="menu-item">
          Add Student
        </NavLink>

        <NavLink to="/courses" className="menu-item">
          Courses
        </NavLink>

        <NavLink to="/reports" className="menu-item">
          Reports
        </NavLink>

      </nav>

      <div className="sidebar-bottom">
        <p>Student Management</p>
        <small>Powered by FastAPI + React</small>
      </div>

    </aside>
  );
}

export default Sidebar;
