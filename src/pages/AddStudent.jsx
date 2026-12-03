
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./AddStudent.css";

const API_URL = "http://127.0.0.1:8000/students/";
const COURSE_API_URL = "http://127.0.0.1:8000/courses/";

function AddStudent() {
  const navigate = useNavigate();
  const { studentId } = useParams();

  const isEditMode = Boolean(studentId);

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [courseError, setCourseError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    phone: ""
  });

  // Fetch only courses created in Course Management
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setCourseError("");

        const response = await axios.get(COURSE_API_URL);

        const createdCourses = response.data.filter(
          (course) => course.id !== null && course.id !== undefined
        );

        setCourses(createdCourses);
      } catch (error) {
        console.error("Error fetching courses:", error);
        setCourseError("Unable to load courses. Please try again.");
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // Load existing student information in edit mode
  useEffect(() => {
    if (!isEditMode) return;

    const fetchStudent = async () => {
      try {
        const response = await axios.get(`${API_URL}${studentId}`);

        setFormData({
          name: response.data.name,
          email: response.data.email,
          course: response.data.course,
          phone: response.data.phone || ""
        });
      } catch (error) {
        alert("Unable to load student information");
        navigate("/students");
      } finally {
        setFetching(false);
      }
    };

    fetchStudent();
  }, [studentId, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (coursesLoading) {
      alert("Please wait while courses are loading.");
      return;
    }

    const selectedCourse = courses.find(
      (course) =>
        course.name.trim().toLowerCase() ===
        formData.course.trim().toLowerCase()
    );

    // Allow an existing legacy course to remain unchanged while editing
    const existingCourseUnchanged =
      isEditMode &&
      !selectedCourse &&
      formData.course.trim() !== "";

    if (!selectedCourse && !existingCourseUnchanged) {
      alert("Please select a course from the available course list.");
      return;
    }

    try {
      setLoading(true);

      if (isEditMode) {
        await axios.put(`${API_URL}${studentId}`, formData);
        alert("Student updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        alert("Student added successfully!");
      }

      navigate("/students");
    } catch (error) {
      const detail = error.response?.data?.detail;

      alert(
        typeof detail === "string"
          ? detail
          : "Unable to save student information"
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="form-loading">Loading student information...</div>;
  }

  return (
    <div className="add-student-page">

      <div className="add-student-header">
        <div>
          <span className="page-label">STUDENT MANAGEMENT</span>

          <h1>{isEditMode ? "Edit Student" : "Add New Student"}</h1>

          <p>
            {isEditMode
              ? "Update the selected student's information."
              : "Fill in the details to register a new student."}
          </p>
        </div>
      </div>

      <div className="add-student-card">

        <div className="form-card-header">
          <div>
            <h2>Student Information</h2>
            <p>Enter the required student details below.</p>
          </div>

          <span className="form-icon">♙</span>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                disabled={coursesLoading || courses.length === 0}
              >
                <option value="">
                  {coursesLoading
                    ? "Loading courses..."
                    : courses.length === 0
                      ? "No courses available"
                      : "Select a course"}
                </option>

                {courses.map((course) => (
                  <option key={course.id} value={course.name}>
                    {course.name}
                  </option>
                ))}

                {isEditMode &&
                  formData.course &&
                  !courses.some(
                    (course) =>
                      course.name.trim().toLowerCase() ===
                      formData.course.trim().toLowerCase()
                  ) && (
                    <option value={formData.course}>
                      {formData.course} (existing course)
                    </option>
                  )}
              </select>

              {courseError && (
                <small className="course-error">{courseError}</small>
              )}

              {!coursesLoading &&
                !courseError &&
                courses.length === 0 && (
                  <small>
                    Please add a course in Course Management first.
                  </small>
                )}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");

                  if (value.length <= 10) {
                    setFormData((previous) => ({
                      ...previous,
                      phone: value
                    }));
                  }
                }}
                placeholder="Enter 10-digit mobile number"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                inputMode="numeric"
              />
            </div>

          </div>

          <div className="add-form-actions">
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/students")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-btn"
              disabled={loading || coursesLoading || (!isEditMode && courses.length === 0)}
            >
              {loading
                ? "Saving..."
                : isEditMode
                  ? "Update Student"
                  : "Save Student"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddStudent;
