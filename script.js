// Student Management Portal
// Data is stored in the browser using localStorage.

function getStudents() {
    return JSON.parse(localStorage.getItem("students")) || [];
}

function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    const rollNumber = document.getElementById("rollNumber").value.trim();
    const studentName = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value;

    if (!rollNumber || !studentName || !department) {
        alert("Please fill all the fields.");
        return false;
    }

    const students = getStudents();

    const duplicate = students.some(
        student => student.rollNumber.toLowerCase() === rollNumber.toLowerCase()
    );

    if (duplicate) {
        alert("A student with this roll number already exists.");
        return false;
    }

    students.push({
        rollNumber: rollNumber,
        name: studentName,
        department: department
    });

    saveStudents(students);

    document.getElementById("result").textContent =
        "Student " + studentName + " added successfully!";

    document.getElementById("rollNumber").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("department").value = "";

    return false;
}

function displayStudents() {
    const tableBody = document.getElementById("studentTableBody");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!tableBody) {
        return;
    }

    const students = getStudents();
    tableBody.innerHTML = "";

    if (students.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHtml(student.rollNumber)}</td>
            <td>${escapeHtml(student.name)}</td>
            <td>${escapeHtml(student.department)}</td>
            <td>
                <button class="delete-btn" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function deleteStudent(index) {
    const students = getStudents();

    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        saveStudents(students);
        displayStudents();
        updateStudentCount();
    }
}

function updateStudentCount() {
    const countElement = document.getElementById("studentCount");

    if (countElement) {
        countElement.textContent = getStudents().length;
    }
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

document.addEventListener("DOMContentLoaded", function () {
    updateStudentCount();
});
