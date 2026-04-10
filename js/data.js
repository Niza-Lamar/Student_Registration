const users = [
  {
    id: 1,
    username: "student1",
    password: "1234",
    role: "student",
    fullName: "John Banda",
    email: "student1@cuz.ac.zm",
    studentId: "ST001"
  },
  {
    id: 2,
    username: "student2",
    password: "1234",
    role: "student",
    fullName: "Mary Phiri",
    email: "student2@cuz.ac.zm",
    studentId: "ST002"
  },
  {
    id: 3,
    username: "lecturer1",
    password: "1234",
    role: "lecturer",
    fullName: "Dr. Chanda",
    email: "lecturer1@cuz.ac.zm",
    lecturerId: "LEC001"
  },
  {
    id: 4,
    username: "lecturer2",
    password: "1234",
    role: "lecturer",
    fullName: "Mr. Zulu",
    email: "lecturer2@cuz.ac.zm",
    lecturerId: "LEC002"
  },
  {
    id: 5,
    username: "admin1",
    password: "1234",
    role: "admin",
    fullName: "System Administrator",
    email: "admin1@cuz.ac.zm"
  }
];

const lecturers = [
  {
    lecturerId: "LEC001",
    name: "Dr. Chanda",
    department: "Computer Science"
  },
  {
    lecturerId: "LEC002",
    name: "Mr. Zulu",
    department: "Business Administration"
  }
];

const courses = [
  {
    courseCode: "CSC101",
    courseName: "Introduction to Programming",
    lecturerId: "LEC001",
    day: "Monday",
    time: "08:00 - 10:00",
    room: "Lab 1",
    capacity: 40,
    enrolled: 32,
    prerequisite: null
  },
  {
    courseCode: "CSC201",
    courseName: "Data Structures",
    lecturerId: "LEC001",
    day: "Tuesday",
    time: "10:00 - 12:00",
    room: "Lab 2",
    capacity: 35,
    enrolled: 30,
    prerequisite: "CSC101"
  },
  {
    courseCode: "CSC220",
    courseName: "Web Development",
    lecturerId: "LEC001",
    day: "Wednesday",
    time: "09:00 - 11:00",
    room: "ICT 3",
    capacity: 45,
    enrolled: 41,
    prerequisite: "CSC101"
  },
  {
    courseCode: "BUS101",
    courseName: "Business Communication",
    lecturerId: "LEC002",
    day: "Thursday",
    time: "11:00 - 13:00",
    room: "B2",
    capacity: 50,
    enrolled: 28,
    prerequisite: null
  },
  {
    courseCode: "MAT110",
    courseName: "Discrete Mathematics",
    lecturerId: "LEC001",
    day: "Monday",
    time: "08:30 - 10:30",
    room: "M1",
    capacity: 40,
    enrolled: 40,
    prerequisite: null
  },
  {
    courseCode: "CSC310",
    courseName: "Database Systems",
    lecturerId: "LEC001",
    day: "Friday",
    time: "14:00 - 16:00",
    room: "Lab 4",
    capacity: 30,
    enrolled: 18,
    prerequisite: "CSC201"
  }
];

const enrollments = [
  {
    studentId: "ST001",
    courseCode: "CSC101",
    status: "Completed",
    grade: "A"
  },
  {
    studentId: "ST001",
    courseCode: "BUS101",
    status: "Enrolled",
    grade: "-"
  },
  {
    studentId: "ST002",
    courseCode: "CSC101",
    status: "Completed",
    grade: "B+"
  }
];