import { useState } from "react";
import "./App.css";

function App() {
  const [studentName, setStudentName] = useState("");
  const [allStudents, setAllStudents] = useState([]);

  const createHandler = (e) => {
    e.preventDefault();
    if (studentName) {
      const newStudent = {
        id: crypto.randomUUID(),
        name: studentName,
        isPresent: undefined,
      };
      setAllStudents([...allStudents, newStudent]);
      setStudentName("");
    } else {
      alert("Please Add a Student First");
    }
  };

  const deleteHandler = (studentId) => {
    const newStudent = allStudents.filter((item) => item.id !== studentId);
    setAllStudents(newStudent);
  };
  return (
    <div className="App">
      <form className="form" onSubmit={createHandler}>
        <input
          type="text"
          placeholder="Enter a Valid Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="student-section">
        <div className="all-list">
          <h2>All Students</h2>
          <ul>
            {allStudents.map((student) => (
              <li key={student.id}>
                <span>{student.name}</span>
                <button>Edit</button>
                <button onClick={() => deleteHandler(student.id)}>
                  Delete
                </button>
                <button>Present</button>
                <button>Absent</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="present-list">
          <h2>Present Students</h2>
        </div>
        <div className="absent-list">
          <h2>Absent Students</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
