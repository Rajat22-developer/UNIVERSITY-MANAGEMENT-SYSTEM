function showAbout() {
    document.getElementById("aboutModal").style.display = "flex";
}

function hideAbout() {
    document.getElementById("aboutModal").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("aboutModal");
    if (event.target === modal) {
        hideAbout();
    }
}
function adminLogin() {
    const username = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value.trim();
    const errorMsg = document.getElementById("loginError");

    if (username === "" || password === "") {
        errorMsg.textContent = "Please fill all fields!";
        return;
    }

    
    if (username === "shramitgandu" && password === "123") {
        localStorage.setItem("adminLoggedIn", "true");
        window.location.href = "adminDashboard.html"; 
    } else {
        errorMsg.textContent = "Invalid Username or Password!";
    }
}
// Prevent access if not logged in
if (location.pathname.includes("adminDashboard.html")) {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        alert("You must login as Admin first!");
        window.location.href = "adminLogin.html";
    }
}

// Load dashboard student & faculty counts
function updateDashboardCounts() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let faculty = JSON.parse(localStorage.getItem("faculty")) || [];

    document.getElementById("studentCount").innerText = students.length;
    document.getElementById("facultyCount").innerText = faculty.length;
}

// Logout function
function logout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "adminLogin.html";
}

updateDashboardCounts();
// If not logged in as admin, block access
if (location.pathname.includes("manageStudents.html")) {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
        alert("Unauthorized Access! Please Login as Admin.");
        window.location.href = "adminLogin.html";
    }
}

let students = JSON.parse(localStorage.getItem("students")) || [];

function addStudent() {
    const name = document.getElementById("stuName").value.trim();
    const roll = document.getElementById("stuRoll").value.trim();
    const errorMsg = document.getElementById("stuError");

    if (name === "" || roll === "") {
        errorMsg.textContent = "All fields are required!";
        return;
    }

    students.push({ name, roll });
    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("stuName").value = "";
    document.getElementById("stuRoll").value = "";
    errorMsg.textContent = "";
    
    loadStudents();
    updateDashboardCounts();
}

function loadStudents() {
    const table = document.getElementById("stuTable");
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Roll No.</th>
            <th>Action</th>
        </tr>
    `;

    students.forEach((stu, index) => {
        table.innerHTML += `
            <tr>
                <td>${stu.name}</td>
                <td>${stu.roll}</td>
                <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
            </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    loadStudents();
    updateDashboardCounts();
}

loadStudents();


