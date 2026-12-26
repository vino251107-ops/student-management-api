# Student Management REST API

A backend REST API project developed as part of my **Week 3 Full Stack Development Internship at Codomax Digital**.

This project provides APIs to manage student records using Node.js, Express.js, and MySQL.

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- Postman
- dotenv
- Git and GitHub

## Features

- Create a new student
- Retrieve all students
- Retrieve a student by ID
- Update student details
- Delete student records
- MySQL database integration
- Basic input validation
- Duplicate email handling
- Environment variable configuration

## Project Structure

```text
student-management-api/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── studentModel.js
├── routes/
│   └── studentRoutes.js
├── middleware/
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |
| GET | `/api/health` | Check API and database |

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/vino251107-ops/student-management-api.git
```

2. Navigate to the project:

```bash
cd student-management-api
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_management_db
```

5. Create the MySQL database and `students` table using the SQL schema.

6. Start the development server:

```bash
npm run dev
```

API runs at `http://localhost:5000`.

## Testing

All CRUD API endpoints were tested successfully using Postman.

## Learning Outcomes

- Understanding REST API architecture
- Implementing CRUD operations
- Connecting Node.js with MySQL
- Organizing backend code using MVC-style structure
- Testing APIs using Postman
- Managing projects using Git and GitHub

## Internship

**Codomax Digital — Full Stack Development Internship**

Week 3: Student Management REST API

---

Developed as a hands-on backend development project.