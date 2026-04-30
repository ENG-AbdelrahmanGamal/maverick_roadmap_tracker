const courses = [
  "G1 Coding block",
  "G2 MIT mobile",
  "G3 Coding (text)",
  "G4 python",
  "G5 UI & UX",
  "G6 mobile flutter",
  "G7 Game Level 1",
  "G8 Game Level 2",
  "G9 ML level 1",
  "G10 ML Level 2"
];

const specializations = [
  "All Specializations",
  "Coding block",
  "MIT mobile",
  "Coding text",
  "Python",
  "UI & UX",
  "Mobile Flutter",
  "Game Development",
  "Machine Learning"
];

const subscriptions = ["Free Session", "3 Months", "6 Months", "1 Year"];
const paymentStatus = ["Paid", "Not Paid"];
const days = ["Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

const coursesContainer = document.getElementById("coursesContainer");
const overallProgress = document.getElementById("overallProgress");
const overallText = document.getElementById("overallText");

const groupsBody = document.getElementById("groupsBody");
const totalGroups = document.getElementById("totalGroups");
const privateGroups = document.getElementById("privateGroups");
const paidGroups = document.getElementById("paidGroups");
const notPaidGroups = document.getElementById("notPaidGroups");
const totalStudents = document.getElementById("totalStudents");

const tutorsBody = document.getElementById("tutorsBody");

const filterCourse = document.getElementById("filterCourse");
const filterSubscription = document.getElementById("filterSubscription");
const filterPayment = document.getElementById("filterPayment");
const filterTutor = document.getElementById("filterTutor");
const filterSearch = document.getElementById("filterSearch");

/* Navigation */
document.querySelectorAll(".nav-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const pageId = button.dataset.page;

    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));

    document.getElementById(pageId).classList.add("active");
    button.classList.add("active");
  });
});

/* Roadmap */
function createRoadmap() {
  coursesContainer.innerHTML = "";

  courses.forEach((courseName, courseIndex) => {
    const courseCard = document.createElement("div");
    courseCard.className = "course-card";
    courseCard.dataset.courseIndex = courseIndex;

    courseCard.innerHTML = `
      <div class="course-header">
        <img src="logo.png" class="course-logo" alt="Maverick Logo" />
        <h2 class="course-title">${courseName}</h2>
        <div class="progress">
          <div class="progress-fill course-fill"></div>
        </div>
        <div class="course-progress-text">0%</div>
      </div>

      <div class="sessions-grid"></div>
    `;

    const sessionsGrid = courseCard.querySelector(".sessions-grid");

    for (let sessionNumber = 1; sessionNumber <= 12; sessionNumber++) {
      const sessionCard = document.createElement("div");
      sessionCard.className = "session-card";
      sessionCard.dataset.courseIndex = courseIndex;
      sessionCard.dataset.sessionNumber = sessionNumber;

      sessionCard.innerHTML = `
        <div class="session-title">
          <span>Session ${sessionNumber}</span>
          <span class="badge">0/3</span>
        </div>

        <label class="check-row">
          <input type="checkbox" class="material-check" data-type="slides" />
          Slides Done
        </label>

        <label class="check-row">
          <input type="checkbox" class="material-check" data-type="project" />
          Project Done
        </label>

        <label class="check-row">
          <input type="checkbox" class="material-check" data-type="resources" />
          Resources Done
        </label>

        <textarea class="session-notes" placeholder="Session notes..."></textarea>
      `;

      sessionsGrid.appendChild(sessionCard);
    }

    coursesContainer.appendChild(courseCard);
  });

  addRoadmapEvents();
  loadRoadmap();
  updateProgress();
}

function addRoadmapEvents() {
  document.querySelectorAll(".material-check").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      updateProgress();
      saveRoadmap(false);
    });
  });

  document.querySelectorAll(".session-notes").forEach((textarea) => {
    textarea.addEventListener("input", () => saveRoadmap(false));
  });
}

function getRoadmapData() {
  const data = [];

  document.querySelectorAll(".session-card").forEach((card) => {
    data.push({
      courseIndex: Number(card.dataset.courseIndex),
      sessionNumber: Number(card.dataset.sessionNumber),
      slides: card.querySelector('[data-type="slides"]').checked,
      project: card.querySelector('[data-type="project"]').checked,
      resources: card.querySelector('[data-type="resources"]').checked,
      notes: card.querySelector(".session-notes").value
    });
  });

  return data;
}

function saveRoadmap(showAlert = true) {
  localStorage.setItem("maverickRoadmapData", JSON.stringify(getRoadmapData()));

  if (showAlert) alert("Roadmap saved successfully!");
}

function loadRoadmap() {
  const saved = JSON.parse(localStorage.getItem("maverickRoadmapData") || "[]");

  saved.forEach((item) => {
    const card = document.querySelector(
      `.session-card[data-course-index="${item.courseIndex}"][data-session-number="${item.sessionNumber}"]`
    );

    if (!card) return;

    card.querySelector('[data-type="slides"]').checked = item.slides;
    card.querySelector('[data-type="project"]').checked = item.project;
    card.querySelector('[data-type="resources"]').checked = item.resources;
    card.querySelector(".session-notes").value = item.notes || "";
  });
}

function updateProgress() {
  let totalItems = 0;
  let completedItems = 0;

  document.querySelectorAll(".course-card").forEach((courseCard) => {
    let courseTotal = 0;
    let courseCompleted = 0;

    courseCard.querySelectorAll(".session-card").forEach((sessionCard) => {
      const checks = sessionCard.querySelectorAll(".material-check");
      const done = Array.from(checks).filter((check) => check.checked).length;

      totalItems += checks.length;
      completedItems += done;
      courseTotal += checks.length;
      courseCompleted += done;

      sessionCard.querySelector(".badge").textContent = `${done}/3`;
      sessionCard.classList.toggle("done", done === 3);
    });

    const coursePercent = courseTotal === 0 ? 0 : Math.round((courseCompleted / courseTotal) * 100);
    courseCard.querySelector(".course-fill").style.width = `${coursePercent}%`;
    courseCard.querySelector(".course-progress-text").textContent = `${coursePercent}%`;
  });

  const overallPercent = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
  overallProgress.style.width = `${overallPercent}%`;
  overallText.textContent = `${overallPercent}% completed — ${completedItems}/${totalItems} items done`;
}

function resetRoadmap() {
  const sure = confirm("Are you sure you want to reset all roadmap progress?");
  if (!sure) return;

  localStorage.removeItem("maverickRoadmapData");
  createRoadmap();
}

/* Tutors */
function getTutors() {
  const saved = JSON.parse(localStorage.getItem("maverickTutorsData") || "[]");

  if (saved.length === 0) {
    return [
      {
        name: "Abdelrahman Gamal",
        specialization: "All Specializations",
        contact: "",
        notes: "Main tutor"
      }
    ];
  }

  return saved;
}

function saveTutors(showAlert = true) {
  const tutors = [];

  document.querySelectorAll(".tutor-row").forEach((row) => {
    tutors.push({
      name: row.querySelector(".tutor-name").value,
      specialization: row.querySelector(".tutor-specialization").value,
      contact: row.querySelector(".tutor-contact").value,
      notes: row.querySelector(".tutor-notes").value
    });
  });

  localStorage.setItem("maverickTutorsData", JSON.stringify(tutors));
  updateTutorDropdowns();

  if (showAlert) alert("Tutors saved successfully!");
}

function createTutorRow(tutor = {}) {
  const tr = document.createElement("tr");
  tr.className = "tutor-row";

  tr.innerHTML = `
    <td><input class="tutor-input tutor-name" type="text" placeholder="Tutor name" value="${escapeAttr(tutor.name || "")}" /></td>

    <td>
      <select class="tutor-select tutor-specialization">
        ${specializations.map((spec) => `<option value="${spec}" ${tutor.specialization === spec ? "selected" : ""}>${spec}</option>`).join("")}
      </select>
    </td>

    <td><input class="tutor-input tutor-contact" type="text" placeholder="Phone / email" value="${escapeAttr(tutor.contact || "")}" /></td>

    <td><textarea class="tutor-notes" placeholder="Tutor notes">${escapeText(tutor.notes || "")}</textarea></td>

    <td><button class="delete-tutor">Delete</button></td>
  `;

  tr.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", () => saveTutors(false));
    input.addEventListener("change", () => saveTutors(false));
  });

  tr.querySelector(".delete-tutor").addEventListener("click", () => {
    tr.remove();
    saveTutors(false);
  });

  tutorsBody.appendChild(tr);
}

function renderTutors() {
  tutorsBody.innerHTML = "";
  getTutors().forEach((tutor) => createTutorRow(tutor));
  updateTutorDropdowns();
}

function updateTutorDropdowns() {
  const tutors = getTutors().map((tutor) => tutor.name).filter(Boolean);
  const uniqueTutors = [...new Set(tutors)];

  document.querySelectorAll(".group-tutor").forEach((select) => {
    const currentValue = select.value;
    select.innerHTML = uniqueTutors.map((tutor) => `<option value="${tutor}">${tutor}</option>`).join("");

    if (uniqueTutors.includes(currentValue)) {
      select.value = currentValue;
    }
  });

  filterTutor.innerHTML = `<option value="">All Tutors</option>` + uniqueTutors.map((tutor) => `<option value="${tutor}">${tutor}</option>`).join("");
}

function clearTutors() {
  const sure = confirm("Are you sure you want to clear all tutors?");
  if (!sure) return;

  localStorage.removeItem("maverickTutorsData");
  tutorsBody.innerHTML = "";
  updateTutorDropdowns();
}

/* Groups */
function fillFilterCourse() {
  filterCourse.innerHTML = `<option value="">All Courses</option>` + courses.map((course) => `<option value="${course}">${course}</option>`).join("");
}

function getGroups() {
  return JSON.parse(localStorage.getItem("maverickGroupsData") || "[]");
}

function saveGroups(showAlert = true) {
  const groups = [];

  document.querySelectorAll(".group-row").forEach((row) => {
    groups.push({
      name: row.querySelector(".group-name").value,
      course: row.querySelector(".group-course").value,
      day: row.querySelector(".group-day").value,
      time: row.querySelector(".group-time").value,
      duration: row.querySelector(".group-duration").value,
      subscription: row.querySelector(".group-subscription").value,
      payment: row.querySelector(".group-payment").value,
      studentsCount: row.querySelector(".group-students-count").value,
      studentsNames: row.querySelector(".students-input").value,
      isPrivate: row.querySelector(".private-box").checked,
      tutor: row.querySelector(".group-tutor").value,
      notes: row.querySelector(".group-notes").value
    });
  });

  localStorage.setItem("maverickGroupsData", JSON.stringify(groups));

  if (showAlert) alert("Groups saved successfully!");

  applyFilters();
  updateGroupsSummary();
}

function createGroupRow(group = {}) {
  const tr = document.createElement("tr");
  tr.className = "group-row";

  const tutorNames = getTutors().map((tutor) => tutor.name).filter(Boolean);

  tr.innerHTML = `
    <td><input class="group-input group-name" type="text" placeholder="Group name" value="${escapeAttr(group.name || "")}" /></td>

    <td>
      <select class="group-select group-course">
        ${courses.map((course) => `<option value="${course}" ${group.course === course ? "selected" : ""}>${course}</option>`).join("")}
      </select>
    </td>

    <td>
      <select class="group-select group-day">
        ${days.map((day) => `<option value="${day}" ${group.day === day ? "selected" : ""}>${day}</option>`).join("")}
      </select>
    </td>

    <td><input class="group-input group-time" type="time" value="${escapeAttr(group.time || "")}" /></td>

    <td>
      <select class="group-select group-duration">
        <option value="30 min" ${group.duration === "30 min" ? "selected" : ""}>30 min</option>
        <option value="1 hour" ${group.duration === "1 hour" ? "selected" : ""}>1 hour</option>
        <option value="1.5 hours" ${group.duration === "1.5 hours" ? "selected" : ""}>1.5 hours</option>
        <option value="2 hours" ${group.duration === "2 hours" ? "selected" : ""}>2 hours</option>
      </select>
    </td>

    <td>
      <select class="group-select group-subscription">
        ${subscriptions.map((sub) => `<option value="${sub}" ${group.subscription === sub ? "selected" : ""}>${sub}</option>`).join("")}
      </select>
    </td>

    <td>
      <select class="group-select group-payment">
        ${paymentStatus.map((status) => `<option value="${status}" ${group.payment === status ? "selected" : ""}>${status}</option>`).join("")}
      </select>
    </td>

    <td><input class="group-input group-students-count" type="number" min="0" placeholder="0" value="${escapeAttr(group.studentsCount || "")}" /></td>

    <td><textarea class="students-input" placeholder="Student 1&#10;Student 2&#10;Student 3">${escapeText(group.studentsNames || "")}</textarea></td>

    <td style="text-align:center;"><input class="private-box" type="checkbox" ${group.isPrivate ? "checked" : ""} /></td>

    <td>
      <select class="group-select group-tutor">
        ${tutorNames.map((tutor) => `<option value="${tutor}" ${group.tutor === tutor ? "selected" : ""}>${tutor}</option>`).join("")}
      </select>
    </td>

    <td><textarea class="group-notes" placeholder="Notes">${escapeText(group.notes || "")}</textarea></td>

    <td><button class="delete-group">Delete</button></td>
  `;

  tr.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", () => saveGroups(false));
    input.addEventListener("change", () => saveGroups(false));
  });

  tr.querySelector(".delete-group").addEventListener("click", () => {
    tr.remove();
    saveGroups(false);
  });

  groupsBody.appendChild(tr);
  applyFilters();
  updateGroupsSummary();
}

function renderGroups() {
  groupsBody.innerHTML = "";
  const groups = getGroups();

  if (groups.length === 0) {
    createGroupRow({
      name: "Maverick Group 1",
      course: courses[0],
      day: "Friday",
      duration: "1 hour",
      subscription: "Free Session",
      payment: "Not Paid",
      studentsCount: 0,
      isPrivate: false,
      tutor: getTutors()[0]?.name || ""
    });
    return;
  }

  groups.forEach((group) => createGroupRow(group));
}

function updateGroupsSummary() {
  const visibleRows = Array.from(document.querySelectorAll(".group-row")).filter((row) => !row.classList.contains("hidden-row"));

  let privateCount = 0;
  let studentsCount = 0;
  let paidCount = 0;
  let notPaidCount = 0;

  visibleRows.forEach((row) => {
    if (row.querySelector(".private-box").checked) privateCount++;

    const payment = row.querySelector(".group-payment").value;
    if (payment === "Paid") paidCount++;
    if (payment === "Not Paid") notPaidCount++;

    studentsCount += Number(row.querySelector(".group-students-count").value || 0);
  });

  totalGroups.textContent = visibleRows.length;
  privateGroups.textContent = privateCount;
  paidGroups.textContent = paidCount;
  notPaidGroups.textContent = notPaidCount;
  totalStudents.textContent = studentsCount;
}

function clearGroups() {
  const sure = confirm("Are you sure you want to clear all groups?");
  if (!sure) return;

  localStorage.removeItem("maverickGroupsData");
  groupsBody.innerHTML = "";
  updateGroupsSummary();
}

function applyFilters() {
  const courseValue = filterCourse.value;
  const subscriptionValue = filterSubscription.value;
  const paymentValue = filterPayment.value;
  const tutorValue = filterTutor.value;
  const searchValue = filterSearch.value.trim().toLowerCase();

  document.querySelectorAll(".group-row").forEach((row) => {
    const rowCourse = row.querySelector(".group-course").value;
    const rowSubscription = row.querySelector(".group-subscription").value;
    const rowPayment = row.querySelector(".group-payment").value;
    const rowTutor = row.querySelector(".group-tutor").value;
    const rowName = row.querySelector(".group-name").value.toLowerCase();
    const studentsNames = row.querySelector(".students-input").value.toLowerCase();

    const matchesCourse = !courseValue || rowCourse === courseValue;
    const matchesSubscription = !subscriptionValue || rowSubscription === subscriptionValue;
    const matchesPayment = !paymentValue || rowPayment === paymentValue;
    const matchesTutor = !tutorValue || rowTutor === tutorValue;
    const matchesSearch = !searchValue || rowName.includes(searchValue) || studentsNames.includes(searchValue);

    row.classList.toggle(
      "hidden-row",
      !(matchesCourse && matchesSubscription && matchesPayment && matchesTutor && matchesSearch)
    );
  });

  updateGroupsSummary();
}

function resetFilters() {
  filterCourse.value = "";
  filterSubscription.value = "";
  filterPayment.value = "";
  filterTutor.value = "";
  filterSearch.value = "";
  applyFilters();
}

function exportGroupsToExcel() {
  const visibleRows = Array.from(document.querySelectorAll(".group-row")).filter((row) => !row.classList.contains("hidden-row"));

  const headers = [
    "Group Name",
    "Course",
    "Day",
    "Time",
    "Duration",
    "Subscription",
    "Payment",
    "Students Count",
    "Students Names",
    "Private",
    "Tutor",
    "Notes"
  ];

  const rows = visibleRows.map((row) => [
    row.querySelector(".group-name").value,
    row.querySelector(".group-course").value,
    row.querySelector(".group-day").value,
    row.querySelector(".group-time").value,
    row.querySelector(".group-duration").value,
    row.querySelector(".group-subscription").value,
    row.querySelector(".group-payment").value,
    row.querySelector(".group-students-count").value,
    row.querySelector(".students-input").value,
    row.querySelector(".private-box").checked ? "Yes" : "No",
    row.querySelector(".group-tutor").value,
    row.querySelector(".group-notes").value
  ]);

  const htmlTable = `
    <html>
      <head>
        <meta charset="UTF-8" />
      </head>
      <body>
        <table border="1">
          <tr>${headers.map((header) => `<th>${escapeText(header)}</th>`).join("")}</tr>
          ${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeText(cell).replaceAll("\n", "<br>")}</td>`).join("")}</tr>`).join("")}
        </table>
      </body>
    </html>
  `;

  const blob = new Blob([htmlTable], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "maverick-groups-bookings.xls";
  link.click();
  URL.revokeObjectURL(link.href);
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/* Buttons */
document.getElementById("saveRoadmapBtn").addEventListener("click", () => saveRoadmap(true));
document.getElementById("resetRoadmapBtn").addEventListener("click", resetRoadmap);

document.getElementById("addGroupBtn").addEventListener("click", () => {
  createGroupRow({
    course: courses[0],
    day: "Friday",
    duration: "1 hour",
    subscription: "Free Session",
    payment: "Not Paid",
    studentsCount: 0,
    tutor: getTutors()[0]?.name || ""
  });
  saveGroups(false);
});

document.getElementById("saveGroupsBtn").addEventListener("click", () => saveGroups(true));
document.getElementById("clearGroupsBtn").addEventListener("click", clearGroups);
document.getElementById("exportExcelBtn").addEventListener("click", exportGroupsToExcel);

document.getElementById("addTutorBtn").addEventListener("click", () => {
  createTutorRow({
    name: "",
    specialization: "All Specializations",
    contact: "",
    notes: ""
  });
  saveTutors(false);
});

document.getElementById("saveTutorsBtn").addEventListener("click", () => saveTutors(true));
document.getElementById("clearTutorsBtn").addEventListener("click", clearTutors);

filterCourse.addEventListener("change", applyFilters);
filterSubscription.addEventListener("change", applyFilters);
filterPayment.addEventListener("change", applyFilters);
filterTutor.addEventListener("change", applyFilters);
filterSearch.addEventListener("input", applyFilters);
document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);

/* Start App */
fillFilterCourse();
renderTutors();
createRoadmap();
renderGroups();
applyFilters();
