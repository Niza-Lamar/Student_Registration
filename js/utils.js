function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getFromStorage(key) {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
}

function removeFromStorage(key) {
  localStorage.removeItem(key);
}

function getCurrentUser() {
  return getFromStorage("currentUser");
}

function logoutUser() {
  removeFromStorage("currentUser");
  window.location.href = "index.html";
}

function protectPage(expectedRole) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    window.location.href = "index.html";
    return;
  }

  if (expectedRole && currentUser.role !== expectedRole) {
    window.location.href = "index.html";
  }
}

function initializeStorage() {
  if (!getFromStorage("courses")) {
    saveToStorage("courses", courses);
  }

  if (!getFromStorage("enrollments")) {
    saveToStorage("enrollments", enrollments);
  }

  if (!getFromStorage("lecturers")) {
    saveToStorage("lecturers", lecturers);
  }
}

function getStoredCourses() {
  return getFromStorage("courses") || [];
}

function getStoredEnrollments() {
  return getFromStorage("enrollments") || [];
}

function getStoredLecturers() {
  return getFromStorage("lecturers") || [];
}

function saveEnrollments(updatedEnrollments) {
  saveToStorage("enrollments", updatedEnrollments);
}

function saveCourses(updatedCourses) {
  saveToStorage("courses", updatedCourses);
}

function findLecturerName(lecturerId) {
  const storedLecturers = getStoredLecturers();
  const lecturer = storedLecturers.find((item) => item.lecturerId === lecturerId);
  return lecturer ? lecturer.name : "Not Assigned";
}

function parseTimeRange(timeRange) {
  const [start, end] = timeRange.split(" - ").map((value) => value.trim());

  function convertToMinutes(time) {
    const [hour, minute] = time.split(":").map(Number);
    return hour * 60 + minute;
  }

  return {
    start: convertToMinutes(start),
    end: convertToMinutes(end)
  };
}

function hasTimeConflict(courseA, courseB) {
  if (courseA.day !== courseB.day) {
    return false;
  }

  const timeA = parseTimeRange(courseA.time);
  const timeB = parseTimeRange(courseB.time);

  return timeA.start < timeB.end && timeB.start < timeA.end;
}