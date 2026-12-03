
import { useEffect, useState } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "./Reports.css";

const API_URL = "http://127.0.0.1:8000/students/";

const COLORS = [
  "#2563eb",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4"
];

function Reports() {
  const [students, setStudents] = useState([]);

  // Fetch student records
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Total students
  const totalStudents = students.length;

 
  // Group students by course (case-insensitive)
  const courseData = Object.values(
    students.reduce((result, student) => {
      const course = student.course.trim();
      const normalizedCourse = course.toLowerCase();

      if (!result[normalizedCourse]) {
        result[normalizedCourse] = {
          name:
            normalizedCourse === "ai"
              ? "AI"
              : course,
          students: 0
        };
      }

      result[normalizedCourse].students += 1;

      return result;
    }, {})
  );

  // Calculate course percentage
  const chartData = courseData.map((course) => ({
    ...course,
    percentage:
      totalStudents > 0
        ? Number(
            ((course.students / totalStudents) * 100).toFixed(1)
          )
        : 0
  }));

  return (
    <div className="reports-page">

      <div className="reports-header">
        <h1>Reports & Analytics</h1>
        <p>Analyze student enrollment and course distribution.</p>
      </div>

      {/* Statistics */}
      <div className="report-stats">

        <div className="report-card">
          <p>Total Students</p>
          <h2>{totalStudents}</h2>
        </div>

        <div className="report-card">
          <p>Total Courses</p>
          <h2>{courseData.length}</h2>
        </div>

        <div className="report-card">
          <p>Average Students per Course</p>
          <h2>
            {courseData.length > 0
              ? (totalStudents / courseData.length).toFixed(1)
              : 0}
          </h2>
        </div>

      </div>

      {/* Charts */}
      <div className="report-charts">

        <div className="chart-card">
          <h3>Students by Course</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="students"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Course Enrollment</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="students"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Course Report Table */}
      <div className="report-table-card">

        <h3>Course-wise Report</h3>

        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Students</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {chartData.map((course) => (
              <tr key={course.name}>
                <td>{course.name}</td>
                <td>{course.students}</td>
                <td>{course.percentage}%</td>
              </tr>
            ))}

            {chartData.length === 0 && (
              <tr>
                <td colSpan="3">
                  No student data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Reports;
