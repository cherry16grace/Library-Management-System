# 📚 Library Management System

A web-based Library Management System designed to simplify and digitize library operations. The application provides separate access for **Admin and Users**, enabling efficient book management, user authentication, and library resource management.

🔗 **Live Demo:** https://library-management-system-jade.vercel.app/

---

## 🚀 Features

### 👨‍💼 Admin
- Secure admin authentication.
- Manage library books.
- Add, update, view, and delete book records.
- Manage library resources and book availability.

### 👤 User
- User registration and login.
- Secure authentication using JWT.
- Browse and view available books.
- Access library-related information.

### 🔐 Authentication & Security
- JWT-based authentication.
- Role-based access for Admin and Users.
- Protected routes to restrict unauthorized access.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| MongoDB | Database |
| JWT | Authentication and authorization |
| HTML5 & CSS3 | Structure and styling |
| JavaScript | Application functionality |

---

## 📂 Project Structure

```text
Library-Management-System/
│
├── client/              # Frontend application
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/              # Backend application
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/cherry16grace/Library-Management-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Library-Management-System
```

### 3. Install Dependencies

Install frontend and backend dependencies separately:

```bash
cd client
npm install
```

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use the variable names expected by your application.

### 5. Run the Application

Start the backend:

```bash
cd server
npm start
```

Start the frontend in another terminal:

```bash
cd client
npm start
```

If your project uses Vite or different scripts, use the commands specified in the respective `package.json` files.

---

## 🎯 Project Objective

The main objective of this project is to replace manual library management activities with a digital platform that makes book management, user access, and library operations more organized and efficient.

---

## 🌟 Key Highlights

- Separate Admin and User functionalities.
- Secure login and authentication.
- Organized book management.
- Full-stack web application architecture.
- User-friendly interface.

---

## 🔮 Future Enhancements

- Book issue and return tracking.
- Due-date reminders and fine calculation.
- Book search and filtering.
- Borrowing history.
- Dashboard with library statistics.

---

## 👩‍💻 Developer

**Cheril Gracenciya A**

GitHub: https://github.com/cherry16grace

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
