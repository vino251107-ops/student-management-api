
const db = require("../config/db");

// Get all students
const getAllStudents = (callback) => {
    db.query("SELECT * FROM students ORDER BY id DESC", callback);
};

// Get student by ID
const getStudentById = (id, callback) => {
    db.query("SELECT * FROM students WHERE id = ?", [id], callback);
};

// Add student
const createStudent = (student, callback) => {
    const { name, email, phone, department, year, gender } = student;

    const sql = `
        INSERT INTO students (name, email, phone, department, year, gender)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, department, year, gender], callback);
};

// Update student
const updateStudent = (id, student, callback) => {
    const { name, email, phone, department, year, gender } = student;

    const sql = `
        UPDATE students
        SET name = ?, email = ?, phone = ?, department = ?, year = ?, gender = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, phone, department, year, gender, id], callback);
};

// Delete student
const deleteStudent = (id, callback) => {
    db.query("DELETE FROM students WHERE id = ?", [id], callback);
};

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
