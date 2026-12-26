
const studentModel = require("../models/studentModel");

// GET all students
exports.getAllStudents = (req, res) => {
    studentModel.getAllStudents((err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error retrieving students",
                error: err.message
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
};

// GET student by ID
exports.getStudentById = (req, res) => {
    const id = req.params.id;

    studentModel.getStudentById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error retrieving student"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            data: results[0]
        });
    });
};

// CREATE student
exports.createStudent = (req, res) => {
    const { name, email, phone, department, year, gender } = req.body;

    if (!name || !email || !phone || !department || !year) {
        return res.status(400).json({
            success: false,
            message: "Please provide name, email, phone, department and year"
        });
    }

    const student = { name, email, phone, department, year, gender };

    studentModel.createStudent(student, (err, result) => {
        if (err) {
            return res.status(err.code === "ER_DUP_ENTRY" ? 409 : 500).json({
                success: false,
                message: err.code === "ER_DUP_ENTRY"
                    ? "Email already exists"
                    : "Error creating student"
            });
        }

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            studentId: result.insertId
        });
    });
};

// UPDATE student
exports.updateStudent = (req, res) => {
    const id = req.params.id;
    const { name, email, phone, department, year, gender } = req.body;

    if (!name || !email || !phone || !department || !year) {
        return res.status(400).json({
            success: false,
            message: "Please provide all required student details"
        });
    }

    const student = { name, email, phone, department, year, gender };

    studentModel.updateStudent(id, student, (err, result) => {
        if (err) {
            return res.status(err.code === "ER_DUP_ENTRY" ? 409 : 500).json({
                success: false,
                message: err.code === "ER_DUP_ENTRY"
                    ? "Email already exists"
                    : "Error updating student"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student updated successfully"
        });
    });
};

// DELETE student
exports.deleteStudent = (req, res) => {
    const id = req.params.id;

    studentModel.deleteStudent(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Error deleting student"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully"
        });
    });
};
