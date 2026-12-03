
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./StudentProfile.css";

const API_URL = "http://127.0.0.1:8000/students/";

function StudentProfile() {
  const { studentId } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch student details using ID
  const fetchStudent = async () => {
    try {
      const response = await axios.get(`${API_URL}${studentId}`);
      setStudent(response.data);
    } catch (error) {
      console.error("Error fetching student:", error);
      setStudent(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [studentId]);

  if (loading) {
    return <h2>Loading student details...</h2>;
  }

  if (!student) {
    return (
      <div className="profile-page">
        <h2>Student not found</h2>
        <button onClick={() => navigate("/students")}>
          Back to Students
        </button>
      </div>
    );
  }

  return (
    <div className="profile-page">

      <div className="profile-header">
        <div>
          <h1>Student Profile</h1>
          <p>View individual student information.</p>
        </div>

        <button
          className="profile-back-btn"
          onClick={() => navigate("/students")}
        >
          Back to Students
        </button>
      </div>

      <div className="profile-card">

        <div className="profile-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>

        <h2>{student.name}</h2>
        <p className="profile-id">Student ID: #{student.id}</p>

        <div className="profile-details">

          <div className="detail-item">
            <label>Email Address</label>
            <p>{student.email}</p>
          </div>

          <div className="detail-item">
            <label>Course</label>
            <p>{student.course}</p>
          </div>

          <div className="detail-item">
            <label>Phone Number</label>
            <p>{student.phone || "Not provided"}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentProfile;
