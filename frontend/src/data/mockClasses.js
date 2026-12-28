/** Demo classes for the Class Management page (replace with API data later). */
const cls = (code, grade, stream, teacher, room, medium, enrolled, capacity, section) => ({
  code, grade, stream, teacher, room, medium, enrolled, capacity, section,
});

export const MOCK_CLASSES = [
  cls("CLS-10A", "Grade 10", "Science A", "Mrs. Malini Wickramasinghe", "Room 204", "English", 38, 40, "Section A"),
  cls("CLS-10B", "Grade 10", "Commerce B", "Mr. Ruwan Jayasinghe", "Room 206", "Sinhala", 40, 40, "Section B"),
  cls("CLS-11A", "Grade 11", "Science A", "Ms. Chamari Dissanayake", "Lab Block 1", "English", 36, 40, "Section A"),
  cls("CLS-12P", "Grade 12", "Physical Science", "Mr. Pradeep Bandara", "Senior Wing 301", "English", 34, 35, "Section A"),
  cls("CLS-09C", "Grade 9", "Section C", "Ms. Dilani Pathirana", "Room 108", "Sinhala", 41, 42, "Section C"),
  cls("CLS-08A", "Grade 8", "Section A", "Mr. Harsha Gunathilaka", "Room 102", "English", 39, 40, "Section A"),
];