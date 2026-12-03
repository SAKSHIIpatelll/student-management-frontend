
import { useEffect, useState } from "react";
import axios from "axios";
import "./Courses.css";

const API_URL = "http://127.0.0.1:8000/courses/";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState("");

  // Fetch courses from backend
  const fetchCourses = async () => {
    try {
      const response = await axios.get(API_URL);
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Add a new course
  const handleAddCourse = async (e) => {
    e.preventDefault();

    const courseName = newCourse.trim();

    if (!courseName) {
      alert("Please enter a course name");
      return;
    }

    try {
      await axios.post(API_URL, {
        name: courseName
      });

      alert("Course added successfully!");
      setNewCourse("");

      fetchCourses();

    } catch (error) {
      alert(
        error.response?.data?.detail || "Unable to add course"
      );
    }
  };

  // Delete a course
  const handleDeleteCourse = async (courseId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}${courseId}`);

      alert("Course deleted successfully!");

      fetchCourses();

    } catch (error) {
      alert(
        error.response?.data?.detail || "Unable to delete course"
      );
    }
  };

  return (
    <div className="courses-page">

      <div className="courses-header">
        <h1>Course Management</h1>
        <p>Manage all available courses.</p>
      </div>

      <div className="course-form-card">
        <h3>Course Information</h3>

        <form onSubmit={handleAddCourse}>
          <input
            type="text"
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
            placeholder="Enter course name"
          />

          <button type="submit">
            Add Course
          </button>
        </form>

        <small>
          Courses are stored separately in the database.
        </small>
      </div>

      <div className="course-list-card">

        <h2>Available Courses</h2>

        <div className="course-grid">

          {courses.map((course) => (
            <div className="course-item" key={course.id}>
              <div>
                <h3>{course.name}</h3>
                <p>{course.total_students} students enrolled</p>

                {course.total_students > 0 && (
                  <small className="course-warning">
                    Move all students to another course before removing this course.
                  </small>
                )}
              </div>

              <button
                className="delete-course-btn"
                disabled={course.total_students > 0}
                onClick={() => handleDeleteCourse(course.id)}
                title={
                  course.total_students > 0
                    ? "Move students to another course first"
                    : "Delete course"
                }
              >
                {course.total_students > 0 ? "In Use" : "Delete"}
              </button>
            </div>
          ))}

          {courses.length === 0 && (
            <p>No courses found. Add your first course.</p>
          )}

        </div>
      </div>

    </div>
  );
}

export default Courses;
