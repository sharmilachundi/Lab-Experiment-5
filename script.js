
// Array of Objects
const enrollments = [
    {
        studentName: "Nithvika",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kyathi",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Sai",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

// Display Students
function displayStudents() {

    // Get selected department
    let dept = document.getElementById("department").value;

    // filter() method
    let filteredStudents = enrollments.filter(student =>
        dept === "All" || student.department === dept
    );

    // Display student records
    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    filteredStudents.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    // map() method
    let jsStudents = enrollments
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    // reduce() method
    let totalCount = enrollments
        .filter(student => student.courseName === "JavaScript")
        .reduce((count, student) =>
            count + (student.status === "Enrolled" ? 1 : 0), 0
        );

    // Display filtered student names
    let names = filteredStudents.map(student => student.studentName);

    document.getElementById("selectedDept").innerText = dept;

    document.getElementById("studentNames").innerText =
        names.join(", ") || "No students";

    document.getElementById("jsStudents").innerText =
        jsStudents.join(", ");

    document.getElementById("totalCount").innerText = totalCount;
}

// Initial display
displayStudents();
