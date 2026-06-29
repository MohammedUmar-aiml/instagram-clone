# 📸 Instagram Clone (MERN Stack)

<div align="center">

### A Modern Full-Stack Social Media Application Inspired by Instagram

Built with **React**, **Node.js**, **Express.js**, **MongoDB**, and **JWT Authentication**

> 🚧 This project is actively under development with new features and UI enhancements being added continuously.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js\&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express\&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb\&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)

</div>

---

# 📖 Overview

Instagram Clone is a full-stack social media application developed using the **MERN Stack**.

The project demonstrates secure user authentication, post creation, likes, comments, REST API development, MongoDB integration, and a modern React frontend.

The goal of this project is to strengthen full-stack development skills by implementing scalable architecture, reusable React components, secure authentication, and clean software engineering practices.

---

# ✨ Current Features

## 🔐 Authentication

* Secure User Login
* JWT Authentication
* Protected Routes
* Password Hashing using bcrypt

---

## 📸 Posts

* Create New Posts
* View Feed
* Like / Unlike Posts
* Comment on Posts

---

## 💻 Frontend

* React + Vite
* React Router
* Axios API Integration
* Context API Authentication
* Component-Based Architecture

---

## ⚙ Backend

* REST API using Express.js
* MongoDB Database
* Mongoose ODM
* JWT Authentication
* Secure Middleware
* MVC Architecture

---

# 🛠 Tech Stack

### Frontend

* React
* Vite
* React Router
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Authentication

* JWT
* bcryptjs

### Development Tools

* Git
* GitHub
* VS Code
* Thunder Client

---

# 🏗 Project Architecture

```text
                    React + Vite
                          │
                     Axios API Calls
                          │
                    Express.js Server
                          │
                 Authentication Middleware
                          │
                      MongoDB Database
```

---

# 📂 Project Structure

```text
instagram-clone/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

# 🚀 Getting Started

## Clone the Repository

```bash
git clone https://github.com/MohammedUmar-aiml/instagram-clone.git
```

## Install Dependencies

### Client

```bash
cd client
npm install
```

### Server

```bash
cd ../server
npm install
```

## Configure Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_SECRET_KEY
```

## Start the Backend

```bash
cd server
npm run dev
```

## Start the Frontend

```bash
cd client
npm run dev
```

---

# 📡 Current API Endpoints

## Authentication

* POST `/api/auth/register`
* POST `/api/auth/login`

## Posts

* GET `/api/posts`
* POST `/api/posts`
* PUT `/api/posts/:id/like`
* POST `/api/posts/:id/comment`

---

# 📸 Screenshots

## Login Page

![Login](screenshots/login-page.png)

---

## Create Post

![Create Post](screenshots/create-post.png)

---

## Feed

![Feed](screenshots/feed.png)

---

## Post Interactions (Likes & Comments)

![Interactions](screenshots/post-interactions.png)
---

# 📚 Key Learning Outcomes

* MERN Stack Development
* JWT Authentication
* REST API Design
* MongoDB Data Modeling
* React Context API
* React Router
* Axios Integration
* MVC Architecture
* Component-Based UI Development
* Git & GitHub Workflow

---

# 🗺 Roadmap

## ✅ Completed

* JWT Authentication
* Protected Routes
* Create Posts
* Feed
* Like System
* Comment System
* Modern React UI

---

## 🚧 Currently Working On

* Sidebar Navigation
* Search Page
* Profile Page
* Settings Page
* Responsive Design

---

## 🔮 Future Features

* Follow / Unfollow Users
* Notifications
* Saved Posts
* Cloudinary Image Upload
* AI Caption Generator
* AI Hashtag Suggestions

---

# 👨‍💻 Developer

**Shaik Mohammed Umar**

B.Tech Computer Science & Engineering (Artificial Intelligence & Machine Learning)

Takshashila University

**Interests**

* Full Stack Development
* Artificial Intelligence
* Machine Learning
* Computer Vision
* Software Engineering

**GitHub**

https://github.com/MohammedUmar-aiml

**LinkedIn**

https://www.linkedin.com/in/mohammedumar-aiml

---

# ⭐ Support

If you found this project useful or interesting, please consider giving the repository a ⭐.

Feedback and suggestions are always welcome.

---

<div align="center">

### Thank you for visiting this repository ❤️

**Happy Coding! 🚀**

</div>
