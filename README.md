# 🚀 User Management System

A backend REST API built using **Node.js**, **Express.js**, and **MongoDB** with a clean and scalable folder structure.

---

## ✨ Features

* ✅ Create User
* ✅ Get All Users
* ✅ Get User By ID
* ✅ Update User
* ✅ Delete User
* ✅ Request Validation
* ✅ Service Layer Architecture
* ✅ MongoDB Integration
* ✅ Centralized Response Utility

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Nodemon

---

## 📂 Folder Structure

```text
src
├── config
│   └── db.js
├── constants
│   └── role.constants.js
├── middleware
│   └── validate.middleware.js
├── user
│   ├── user.controller.js
│   ├── user.model.js
│   ├── user.routes.js
│   ├── user.service.js
│   └── user.validator.js
└── utils
    └── response.utils.js
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/code-by-vivek/user-management-system.git
```

### Install Dependencies

```bash
npm install
```

### Run Application

```bash
npm run dev
```

---

## 🌐 API Endpoints

| Method | Endpoint   |
| ------ | ---------- |
| POST   | /users     |
| GET    | /users     |
| GET    | /users/:id |
| PUT    | /users/:id |
| DELETE | /users/:id |

---

## 🔮 Future Improvements

* JWT Authentication
* Role-Based Access Control
* Pagination
* Search & Filtering
* Global Error Handling
* Docker Support
* Redis Caching

---

## 👨‍💻 Author

**Vivek Singh**

GitHub: https://github.com/code-by-vivek

---

⭐ If you found this project useful, consider giving it a star.
