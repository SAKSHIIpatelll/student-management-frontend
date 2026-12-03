
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Students.css";

const API_URL = "http://127.0.0.1:8000/students/";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      alert("Unable to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}${id}`);
      setStudents((previous) =>
        previous.filter((student) => student.id !== id)
      );
      alert("Student deleted successfully!");
    } catch (error) {
      alert(error.response?.data?.detail || "Unable to delete student");
    }
  };

  return (
    <div className="students-page">

      {/* Page Header */}
      <div className="students-header">
        <div>
          <span className="page-label">STUDENT DIRECTORY</span>
          <h1>All Students</h1>
          <p>Manage, search and update your student records.</p>
        </div>

        <button
          className="add-student-btn"
          onClick={() => navigate("/students/add")}
        >
          + Add Student
        </button>
      </div>

      {/* Summary Cards */}
      <div className="student-summary">
        <div className="summary-card">
          <div className="summary-icon blue-icon">♙</div>
          <div>
            <p>Total Students</p>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-icon green-icon">✓</div>
          <div>
            <p>Search Results</p>
            <h2>{filteredStudents.length}</h2>
          </div>
        </div>
      </div>

      {/* Student Table */}
      <div className="students-table-card">

        <div className="students-toolbar">
          <div>
            <h2>Student Records</h2>
            <p>Complete list of registered students</p>
          </div>

          <input
            type="text"
            placeholder="Search name, email or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="students-table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>STUDENT</th>
                <th>EMAIL</th>
                <th>COURSE</th>
                <th>PHONE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    Loading students...
                  </td>
                </tr>
              ) : (
                <>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td className="student-id">#{student.id}</td>

                      <td>
                        <button
                          className="student-profile-link"
                          onClick={() =>
                            navigate(`/students/${student.id}`)
                          }
                        >
                          <span className="table-avatar">
                            {student.name.charAt(0).toUpperCase()}
                          </span>
                          {student.name}
                        </button>
                      </td>

                      <td>{student.email}</td>

                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>

                      <td>{student.phone || "-"}</td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() =>
                              navigate(`/students/edit/${student.id}`)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty-row">
                        No students found.
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Students;
