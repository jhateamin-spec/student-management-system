async function loadStudents() {
  const res = await fetch("/api/students");
  const students = await res.json();

  studentTable.innerHTML = "";

  students.forEach(s => {
    studentTable.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.roll}</td>
        <td>${s.subject}</td>
        <td>${s.attendance}</td>
        <td>
          <button onclick="markAttendance(${s.id})">Present</button>
          <button onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function addStudent() {
  await fetch("/api/students", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      name: name.value,
      roll: roll.value,
      subject: subject.value
    })
  });

  loadStudents();
}

async function deleteStudent(id) {
  await fetch(`/api/students/${id}`, { method: "DELETE" });
  loadStudents();
}

async function markAttendance(id) {
  await fetch(`/api/attendance/${id}`, { method: "POST" });
  loadStudents();
}

loadStudents();