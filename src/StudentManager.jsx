import React, { useEffect, useState } from "react";
import "./StudentManager.css";

const initialStudents = [
  { id: "S001", name: "Gereesh", course: "Mathematics" },
  { id: "S002", name: "Mathew", course: "Physics" },
  { id: "S003", name: "Siva", course: "Chemistry" },
  { id: "S004", name: "Rajesh", course: "Biology" },
  { id: "S005", name: "Bhavesh", course: "Computer Science" },
];

const STORAGE_KEY = "student-manager:students";
const STORAGE_VERSION_KEY = "student-manager:students-version";
const STORAGE_VERSION = "v1";

export default function StudentManager() {
  const [students, setStudents] = useState(() => {
    const storedVersion = localStorage.getItem(STORAGE_VERSION_KEY);
    const stored = localStorage.getItem(STORAGE_KEY);

    // If the stored version is out of date, reset to the current default list.
    if (storedVersion !== STORAGE_VERSION || !stored) {
      localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialStudents));
      return initialStudents;
    }

    try {
      return JSON.parse(stored);
    } catch {
      return initialStudents;
    }
  });

  const [newStudent, setNewStudent] = useState({ id: "", name: "", course: "" });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
  }, [students]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = () => {
    const trimmedId = newStudent.id.trim();
    const trimmedName = newStudent.name.trim();
    const trimmedCourse = newStudent.course.trim();

    if (!trimmedId || !trimmedName || !trimmedCourse) {
      return;
    }

    setStudents((prev) => [...prev, { id: trimmedId, name: trimmedName, course: trimmedCourse }]);
    setNewStudent({ id: "", name: "", course: "" });
  };

  const handleDelete = (studentId) => {
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
  };

  return (
    <div className="student-manager">
      <h2 className="title">Student Manager</h2>

      <div className="form">
        <div className="field">
          <label htmlFor="student-id">Student ID</label>
          <input
            id="student-id"
            name="id"
            value={newStudent.id}
            onChange={handleChange}
            placeholder="Enter ID"
          />
        </div>

        <div className="field">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            name="name"
            value={newStudent.name}
            onChange={handleChange}
            placeholder="Enter name"
          />
        </div>

        <div className="field">
          <label htmlFor="student-course">Course</label>
          <input
            id="student-course"
            name="course"
            value={newStudent.course}
            onChange={handleChange}
            placeholder="Enter course"
          />
        </div>

        <button className="add-button" type="button" onClick={handleAddStudent}>
          Add Student
        </button>
      </div>

      <div className="list">
        {students.length === 0 ? (
          <div className="empty-state">No students available</div>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.course}</td>
                  <td>
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
