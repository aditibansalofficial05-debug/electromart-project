# ⚡ Electromart — Full-Stack MERN E-Commerce Platform

Electromart is a full-stack e-commerce web application built with the MERN stack, designed for electronics retail. It features role-based authentication for customers and administrators, a responsive storefront with dynamic cart management, and a JWT-protected product management API with local image uploads.

---

## 🎥 Project Demo

[![Electromart: Full-Stack MERN E-Commerce Store Project](https://img.youtube.com/vi/1i7i8FQXLR0/0.jpg)](https://www.youtube.com/watch?v=1i7i8FQXLR0)

*Click the image above to watch the full project walkthrough and code explanation on YouTube.*

---

## ✨ Key Features

### Customer Experience
- **Email-Based Authentication:** Secure customer registration and login with `bcryptjs` password hashing and JWT session persistence.
- **Enhanced Auth UX:** Interactive password visibility toggles (Show/Hide) and clear form validation feedback.
- **Interactive Storefront:** Responsive product grid displaying electronics with pricing formatted in Indian Rupees (₹).
- **Dynamic Shopping Cart:** Add, review, and manage items seamlessly while browsing.

### Admin & Backend Capabilities
- **Role-Based Access Control:** Separate admin login flow validated against environment variables, issuing 1-hour JWT bearer tokens for protected routes.
- **Product Management API:** Create and manage product listings via RESTful endpoints (`multipart/form-data`).
- **Image Upload Pipeline:** Physical product image storage and serving handled via Multer (`backend/uploads`).

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Axios, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Auth & Security** | JSON Web Tokens (JWT), bcryptjs, dotenv |
| **File Handling & Testing** | Multer, Postman |

---

## 📁 Project Structure

```text
electromart-project/
├── backend/
│   ├── controllers/       # Auth & product business logic
│   ├── models/            # Mongoose schemas (User, Product)
│   ├── routes/            # Express API routes
│   ├── uploads/           # Uploaded product images (Multer)
│   └── server.js          # Express app entry point (Port 5001)
├── frontend/
│   ├── src/
│   │   ├── components/    # StoreFront, Navbar, AdminDashboard, Auth forms
│   │   └── App.jsx        # Main routing & view state
│   └── vite.config.js     # Vite configuration (Port 5173)
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new customer (`name`, `email`, `password`) |
| `POST` | `/api/auth/login` | Public | Authenticate customer and return JWT |
| `POST` | `/api/auth/admin/login` | Public | Authenticate admin and return admin JWT |
| `GET` | `/api/products` | Public | Fetch all available products |
| `POST` | `/api/products` | Admin (Bearer Token) | Create a new product with image upload (`form-data`) |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone [https://github.com/aditibansalofficial05-debug/electromart-project.git](https://github.com/aditibansalofficial05-debug/electromart-project.git)
cd electromart-project
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:
```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
ADMIN_USER=admin
ADMIN_PASS=your_admin_password
```

Start the backend server:
```bash
npx nodemon server.js
```
The API will run on `http://localhost:5001`.

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 👩‍💻 Author

**Aditi Bansal**