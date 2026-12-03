
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

const API_URL = "http://127.0.0.1:8000/students/";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Calculate dashboard statistics
  const totalStudents = students.length;

  const courseData = Object.values(
    students.reduce((result, student) => {
      if (!result[student.course]) {
        result[student.course] = {
          name: student.course,
          count: 0
        };
      }

      result[student.course].count += 1;
      return result;
    }, {})
  );

  const totalCourses = courseData.length;

  const recentStudents = [...students]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  const topCourse = [...courseData].sort(
    (a, b) => b.count - a.count
  )[0];

  return (
    <div className="dashboard-page">

      {/* Welcome Header */}
      <div className="dashboard-header">
        <div>
          <span className="page-label">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome to StudentHub. Here's what's happening today.</p>
        </div>

      </div>

      {/* Statistics Cards */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Total Students</span>
            <div className="dashboard-stat-icon blue-bg">♙</div>
          </div>
          <h2>{loading ? "..." : totalStudents}</h2>
          <p>Registered student records</p>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Total Courses</span>
            <div className="dashboard-stat-icon green-bg">▤</div>
          </div>
          <h2>{loading ? "..." : totalCourses}</h2>
          <p>Distinct courses in student records</p>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Top Course</span>
            <div className="dashboard-stat-icon purple-bg">★</div>
          </div>
          <h2 className="top-course-value">
            {loading ? "..." : topCourse?.name || "—"}
          </h2>
          <p>
            {loading
              ? "Loading course data"
              : topCourse
                ? `${topCourse.count} students enrolled`
                : "No course data available"}
          </p>
        </div>

      </div>

      {/* Main Dashboard Sections */}
      <div className="dashboard-content">

        {/* Recent Students */}
        <div className="dashboard-panel recent-panel">

          <div className="panel-header">
            <div>
              <h2>Recent Students</h2>
              <p>Latest registered student records</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/students")}
            >
              View All →
            </button>
          </div>

          <div className="dashboard-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>EMAIL</th>
                  <th>COURSE</th>
                  <th>ID</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="dashboard-empty">
                      Loading students...
                    </td>
                  </tr>
                ) : (
                  <>
                    {recentStudents.map((student) => (
                      <tr key={student.id}>
                        <td>
                          <button
                            className="dashboard-student-link"
                            onClick={() =>
                              navigate(`/students/${student.id}`)
                            }
                          >
                            <span className="dashboard-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </span>
                            {student.name}
                          </button>
                        </td>

                        <td>{student.email}</td>

                        <td>
                          <span className="dashboard-course-badge">
                            {student.course}
                          </span>
                        </td>

                        <td>#{student.id}</td>
                      </tr>
                    ))}

                    {recentStudents.length === 0 && (
                      <tr>
                        <td colSpan="4" className="dashboard-empty">
                          No students registered yet.
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Course Overview */}
        <div className="dashboard-panel course-panel">

          <div className="panel-header">
            <div>
              <h2>Course Overview</h2>
              <p>Student distribution by course</p>
            </div>
          </div>

          <div className="course-overview-list">

            {courseData.map((course, index) => {
              const percentage =
                totalStudents > 0
                  ? (course.count / totalStudents) * 100
                  : 0;

              return (
                <div className="course-overview-item" key={course.name}>
                  <div className="course-overview-info">
                    <span>{course.name}</span>
                    <strong>{course.count}</strong>
                  </div>

                  <div className="course-progress">
                    <div
                      className={`course-progress-fill color-${index % 4}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <small>{percentage.toFixed(1)}% of students</small>
                </div>
              );
            })}

            {!loading && courseData.length === 0 && (
              <p className="dashboard-empty">
                No course information available.
              </p>
            )}

          </div>

          <button
            className="course-report-btn"
            onClick={() => navigate("/reports")}
          >
            View Detailed Reports →
          </button>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="quick-actions-panel">
        <div>
          <h2>Quick Actions</h2>
          <p>Frequently used student management options</p>
        </div>

        <div className="quick-actions-buttons">
          <button onClick={() => navigate("/students/add")}>
            + Register Student
          </button>

          <button onClick={() => navigate("/students")}>
            View Students
          </button>

          <button onClick={() => navigate("/courses")}>
            Manage Courses
          </button>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
