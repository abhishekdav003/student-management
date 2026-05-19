// paste your crudcrud url here
const api =
  "https://crudcrud.com/api/2f2f7d81715145738eca3697a0b21b5e/students";

let editStudentId = null;

// page load
window.onload = function () {
  getStudents();
};

// get all students
async function getStudents() {
  let response = await fetch(api);

  let data = await response.json();

  let studentList = document.getElementById("studentList");

  studentList.innerHTML = "";

  // total count
  document.getElementById("total").innerText = data.length;

  data.forEach(function (student) {
    let div = document.createElement("div");

    div.className = "student";

    div.innerHTML = `
      <p><b>Name:</b> ${student.name}</p>

      <p><b>Mobile:</b> ${student.mobile}</p>

      <p><b>Address:</b> ${student.address}</p>

      <button class="edit-btn"
        onclick="editStudent(
          '${student._id}',
          '${student.name}',
          '${student.mobile}',
          '${student.address}'
        )">
        Edit
      </button>

      <button class="delete-btn"
        onclick="deleteStudent('${student._id}')">
        Delete
      </button>
    `;

    studentList.appendChild(div);
  });
}

// add or update student
async function saveStudent() {
  let name = document.getElementById("name").value;

  let mobile = document.getElementById("mobile").value;

  let address = document.getElementById("address").value;

  let studentObj = {
    name: name,
    mobile: mobile,
    address: address,
  };

  // update
  if (editStudentId) {
    await fetch(`${api}/${editStudentId}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(studentObj),
    });

    editStudentId = null;
  }

  // add
  else {
    await fetch(api, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(studentObj),
    });
  }

  clearInputs();

  getStudents();
}

// delete student
async function deleteStudent(id) {
  await fetch(`${api}/${id}`, {
    method: "DELETE",
  });

  getStudents();
}

// edit student
function editStudent(id, name, mobile, address) {
  document.getElementById("name").value = name;

  document.getElementById("mobile").value = mobile;

  document.getElementById("address").value = address;

  editStudentId = id;
}

// clear input fields
function clearInputs() {
  document.getElementById("name").value = "";

  document.getElementById("mobile").value = "";

  document.getElementById("address").value = "";
}
