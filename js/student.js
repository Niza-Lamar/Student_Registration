document.addEventListener("DOMContentLoaded", () => {
  initializeStorage();
  protectPage("student");

  const currentUser = getCurrentUser();
  const welcomeMessage = document.getElementById("welcomeMessage");
  const userRoleDisplay = document.getElementById("userRoleDisplay");
  const logoutBtn = document.getElementById("logoutBtn");
  const actionMessage = document.getElementById("actionMessage");

  const availableCoursesContainer = document.getElementById("availableCoursesContainer");
  const registeredCoursesContainer = document.getElementById("registeredCoursesContainer");
  const gradesContainer = document.getElementById("gradesContainer");

  const registeredCoursesCount = document.getElementById("registeredCoursesCount");
  const completedCoursesCount = document.getElementById("completedCoursesCount");
  const averageGrade = document.getElementById("averageGrade");
  const nextClass = document.getElementById("nextClass");

  if (currentUser) {
    welcomeMessage.textContent = `Welcome back, ${currentUser.fullName}`;
    userRoleDisplay.textContent = "Student";
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutUser);
  }

  function getStudentId() {
    return currentUser.studentId;
  }

  function getStudentEnrollments() {
    const allEnrollments = getStoredEnrollments();
    return allEnrollments.filter((item) => item.studentId === getStudentId());
  }

  function getCourseByCode(courseCode) {
    return getStoredCourses().find((course) => course.courseCode === courseCode);
  }

  function showMessage(message, type = "success") {
    actionMessage.textContent = message;
    actionMessage.className = `action-message ${type} show`;

    setTimeout(() => {
      actionMessage.className = "action-message";
    }, 3000);
  }

  function gradeToPoint(grade) {
    const gradeMap = {
      "A+": 4.0,
      "A": 4.0,
      "B+": 3.5,
      "B": 3.0,
      "C+": 2.5,
      "C": 2.0,
      "D": 1.0,
      "F": 0.0
    };

    return gradeMap[grade] ?? null;
  }

  function calculateAverageGrade(enrollmentList) {
    const gradedCourses = enrollmentList.filter((item) => item.grade && item.grade !== "-");
    if (gradedCourses.length === 0) {
      return "-";
    }

    let total = 0;
    let count = 0;

    gradedCourses.forEach((item) => {
      const points = gradeToPoint(item.grade);
      if (points !== null) {
        total += points;
        count++;
      }
    });

    if (count === 0) {
      return "-";
    }

    return (total / count).toFixed(2);
  }

  function getNextClassText(enrollmentList) {
    const enrolledCourseObjects = enrollmentList
      .filter((item) => item.status === "Enrolled")
      .map((item) => getCourseByCode(item.courseCode))
      .filter(Boolean);

    if (enrolledCourseObjects.length === 0) {
      return "-";
    }

    enrolledCourseObjects.sort((a, b) => {
      const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
      const dayDifference = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);

      if (dayDifference !== 0) {
        return dayDifference;
      }

      return parseTimeRange(a.time).start - parseTimeRange(b.time).start;
    });

    const next = enrolledCourseObjects[0];
    return `${next.day}, ${next.time}`;
  }

  function updateSummary() {
    const studentEnrollments = getStudentEnrollments();

    const enrolled = studentEnrollments.filter((item) => item.status === "Enrolled").length;
    const completed = studentEnrollments.filter((item) => item.status === "Completed").length;

    registeredCoursesCount.textContent = enrolled;
    completedCoursesCount.textContent = completed;
    averageGrade.textContent = calculateAverageGrade(studentEnrollments);
    nextClass.textContent = getNextClassText(studentEnrollments);
  }

  function renderAvailableCourses() {
    const allCourses = getStoredCourses();
    const studentEnrollments = getStudentEnrollments();
    const registeredCodes = studentEnrollments.map((item) => item.courseCode);

    availableCoursesContainer.innerHTML = "";

    allCourses.forEach((course) => {
      const lecturerName = findLecturerName(course.lecturerId);
      const alreadyRegistered = registeredCodes.includes(course.courseCode);

      const card = document.createElement("div");
      card.className = "course-card";

      card.innerHTML = `
        <div class="course-card-header">
          <div>
            <h3>${course.courseCode} - ${course.courseName}</h3>
            <p>${lecturerName}</p>
          </div>
          <span class="status-badge">${course.enrolled}/${course.capacity}</span>
        </div>
        <div class="course-meta">
          <span><strong>Day:</strong> ${course.day}</span>
          <span><strong>Time:</strong> ${course.time}</span>
          <span><strong>Room:</strong> ${course.room}</span>
          <span><strong>Prerequisite:</strong> ${course.prerequisite || "None"}</span>
        </div>
        <div class="course-actions">
          <button class="primary-btn register-btn" data-code="${course.courseCode}" ${alreadyRegistered ? "disabled" : ""}>
            ${alreadyRegistered ? "Already Added" : "Register"}
          </button>
        </div>
      `;

      availableCoursesContainer.appendChild(card);
    });

    document.querySelectorAll(".register-btn").forEach((button) => {
      button.addEventListener("click", () => {
        registerCourse(button.dataset.code);
      });
    });
  }

  function renderRegisteredCourses() {
    const studentEnrollments = getStudentEnrollments();
    registeredCoursesContainer.innerHTML = "";

    if (studentEnrollments.length === 0) {
      registeredCoursesContainer.innerHTML = `<p class="empty-state">No registered courses found.</p>`;
      return;
    }

    studentEnrollments.forEach((enrollment) => {
      const course = getCourseByCode(enrollment.courseCode);
      if (!course) {
        return;
      }

      const lecturerName = findLecturerName(course.lecturerId);

      const card = document.createElement("div");
      card.className = "course-card";

      card.innerHTML = `
        <div class="course-card-header">
          <div>
            <h3>${course.courseCode} - ${course.courseName}</h3>
            <p>${lecturerName}</p>
          </div>
          <span class="status-badge">${enrollment.status}</span>
        </div>
        <div class="course-meta">
          <span><strong>Day:</strong> ${course.day}</span>
          <span><strong>Time:</strong> ${course.time}</span>
          <span><strong>Room:</strong> ${course.room}</span>
          <span><strong>Grade:</strong> ${enrollment.grade}</span>
        </div>
        <div class="course-actions">
          ${
            enrollment.status === "Enrolled"
              ? `<button class="danger-btn drop-btn" data-code="${course.courseCode}">Drop Course</button>`
              : ""
          }
        </div>
      `;

      registeredCoursesContainer.appendChild(card);
    });

    document.querySelectorAll(".drop-btn").forEach((button) => {
      button.addEventListener("click", () => {
        dropCourse(button.dataset.code);
      });
    });
  }

  function renderGrades() {
    const studentEnrollments = getStudentEnrollments();
    gradesContainer.innerHTML = "";

    if (studentEnrollments.length === 0) {
      gradesContainer.innerHTML = `<p class="empty-state">No grades available.</p>`;
      return;
    }

    const table = document.createElement("table");
    table.className = "data-table";

    table.innerHTML = `
      <thead>
        <tr>
          <th>Course Code</th>
          <th>Course Name</th>
          <th>Status</th>
          <th>Grade</th>
          <th>Lecturer</th>
        </tr>
      </thead>
      <tbody>
        ${studentEnrollments
          .map((enrollment) => {
            const course = getCourseByCode(enrollment.courseCode);
            if (!course) {
              return "";
            }

            return `
              <tr>
                <td>${course.courseCode}</td>
                <td>${course.courseName}</td>
                <td>${enrollment.status}</td>
                <td>${enrollment.grade}</td>
                <td>${findLecturerName(course.lecturerId)}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    `;

    gradesContainer.appendChild(table);
  }

  function registerCourse(courseCode) {
    const allCourses = getStoredCourses();
    const allEnrollments = getStoredEnrollments();
    const studentEnrollments = getStudentEnrollments();

    const course = allCourses.find((item) => item.courseCode === courseCode);
    if (!course) {
      showMessage("Course not found.", "error");
      return;
    }

    const alreadyRegistered = studentEnrollments.some((item) => item.courseCode === courseCode);
    if (alreadyRegistered) {
      showMessage("You have already registered for this course.", "error");
      return;
    }

    if (course.enrolled >= course.capacity) {
      showMessage("This course is already full.", "error");
      return;
    }

    if (course.prerequisite) {
      const prerequisiteCompleted = studentEnrollments.some(
        (item) => item.courseCode === course.prerequisite && item.status === "Completed"
      );

      if (!prerequisiteCompleted) {
        showMessage(`You must complete ${course.prerequisite} before registering.`, "error");
        return;
      }
    }

    const currentEnrolledCourses = studentEnrollments
      .filter((item) => item.status === "Enrolled")
      .map((item) => getCourseByCode(item.courseCode))
      .filter(Boolean);

    const conflictCourse = currentEnrolledCourses.find((existingCourse) =>
      hasTimeConflict(existingCourse, course)
    );

    if (conflictCourse) {
      showMessage(
        `Time conflict detected with ${conflictCourse.courseCode} (${conflictCourse.day}, ${conflictCourse.time}).`,
        "error"
      );
      return;
    }

    allEnrollments.push({
      studentId: getStudentId(),
      courseCode: course.courseCode,
      status: "Enrolled",
      grade: "-"
    });

    const updatedCourses = allCourses.map((item) => {
      if (item.courseCode === course.courseCode) {
        return {
          ...item,
          enrolled: item.enrolled + 1
        };
      }
      return item;
    });

    saveEnrollments(allEnrollments);
    saveCourses(updatedCourses);

    showMessage(`${course.courseCode} registered successfully.`);
    refreshDashboard();
  }

  function dropCourse(courseCode) {
    const allCourses = getStoredCourses();
    let allEnrollments = getStoredEnrollments();

    const targetEnrollment = allEnrollments.find(
      (item) =>
        item.studentId === getStudentId() &&
        item.courseCode === courseCode &&
        item.status === "Enrolled"
    );

    if (!targetEnrollment) {
      showMessage("You can only drop active enrolled courses.", "error");
      return;
    }

    allEnrollments = allEnrollments.filter(
      (item) =>
        !(
          item.studentId === getStudentId() &&
          item.courseCode === courseCode &&
          item.status === "Enrolled"
        )
    );

    const updatedCourses = allCourses.map((item) => {
      if (item.courseCode === courseCode) {
        return {
          ...item,
          enrolled: Math.max(item.enrolled - 1, 0)
        };
      }
      return item;
    });

    saveEnrollments(allEnrollments);
    saveCourses(updatedCourses);

    showMessage(`${courseCode} dropped successfully.`);
    refreshDashboard();
  }

  function refreshDashboard() {
    updateSummary();
    renderAvailableCourses();
    renderRegisteredCourses();
    renderGrades();
  }

  refreshDashboard();
});