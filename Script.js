// Today's date
const today = new Date();

document.getElementById("today").textContent =
  today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

// Temporary sample department data
const departmentData = {
  "BSc IT": {
    total: 120,
    present: 98
  },

  "MSc IT": {
    total: 60,
    present: 52
  },

  "BCA": {
    total: 100,
    present: 85
  },

  "BSc CS": {
    total: 90,
    present: 76
  },

  "Other": {
    total: 50,
    present: 40
  }
};

// Department selection
const department =
  document.getElementById("department");

department.addEventListener("change", function() {

  const data = departmentData[this.value];

  document.getElementById("total").textContent =
    data.total;

  document.getElementById("present").textContent =
    data.present;

  document.getElementById("absent").textContent =
    data.total - data.present;

});

// Temporary recent check-in data
const students = [
  {
    name: "Student One",
    reg: "123456",
    time: "09:10 AM"
  },
  {
    name: "Student Two",
    reg: "123457",
    time: "09:15 AM"
  },
  {
    name: "Student Three",
    reg: "123458",
    time: "09:20 AM"
  }
];

const recentList =
  document.getElementById("recentList");

students.forEach(student => {

  const row = document.createElement("tr");

  [
    student.name,
    student.reg,
    student.time,
    "Present"
  ].forEach(value => {

    const cell = document.createElement("td");
    cell.textContent = value;
    row.appendChild(cell);

  });

  recentList.appendChild(row);

});
