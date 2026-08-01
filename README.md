# Task 4: Blog Platform with Comments

A full-stack blogging platform where users can register, log in, create/edit/delete blog posts, and comment on posts. Built as part of the AI Web Development Internship (InAmigos Foundation).

## Key Features

- User registration, login, and JWT-based authentication
- Create, edit, and delete blog posts (owner-only permissions)
- Comment section for user interaction on each post
- Search posts by title/content
- RESTful API backend with MongoDB + Mongoose
- Server-rendered static frontend (no build tools, no frameworks)

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens) + bcryptjs for password hashing
- **Frontend:** Vanilla HTML, CSS, JavaScript (served directly by Express)

## Folder Structure

```
task4-blog-platform/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js                # User schema
│   ├── Post.js                # Blog post schema
│   └── Comment.js             # Comment schema
├── middleware/
│   ├── auth.js                 # JWT protect middleware
│   └── errorHandler.js         # Centralized error handler
├── controllers/
│   ├── authController.js       # Register/Login/Profile logic
│   ├── postController.js       # Post CRUD logic
│   └── commentController.js    # Comment CRUD logic
├── routes/
│   ├── authRoutes.js
│   └── postRoutes.js           # Includes nested comment routes
├── public/                     # Frontend (served statically)
│   ├── index.html              # Home page - list of posts
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html          # Create/edit post form
│   ├── post.html                # Single post + comments
│   ├── css/style.css
│   └── js/
│       ├── api.js               # Shared API/auth helper functions
│       ├── auth.js               # Login/register handlers
│       ├── main.js               # Home page logic
│       ├── post.js               # Single post + comments logic
│       └── dashboard.js          # Create/edit post logic
├── server.js                    # Entry point
├── package.json
├── .env.example
└── .gitignore
```

## Setup Instructions

### 1. Install dependencies

```bash
cd task4-blog-platform
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and update values as needed:

```bash
cp .env.example .env
```

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blog_platform_db
JWT_SECRET=your_jwt_secret_key_change_this
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

If you're using MongoDB Atlas instead of a local instance, replace `MONGO_URI` with your Atlas connection string.

### 3. Start MongoDB

Make sure MongoDB is running locally, or that your Atlas cluster is accessible.

### 4. Run the application

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

### 5. Open in browser

Visit **http://localhost:5000**

## API Endpoints

### Auth
| Method | Endpoint            | Access  | Description           |
|--------|----------------------|---------|------------------------|
| POST   | /api/auth/register    | Public  | Register a new user   |
| POST   | /api/auth/login       | Public  | Login and get JWT     |
| GET    | /api/auth/me           | Private | Get logged-in profile |

### Posts
| Method | Endpoint          | Access          | Description              |
|--------|--------------------|------------------|---------------------------|
| GET    | /api/posts          | Public          | Get all posts (supports `?search=`) |
| GET    | /api/posts/:id       | Public          | Get a single post         |
| POST   | /api/posts           | Private         | Create a new post         |
| PUT    | /api/posts/:id       | Private (owner) | Update a post              |
| DELETE | /api/posts/:id       | Private (owner) | Delete a post (+ its comments) |

### Comments
| Method | Endpoint                                  | Access          | Description             |
|--------|---------------------------------------------|------------------|---------------------------|
| GET    | /api/posts/:postId/comments                   | Public          | Get all comments for a post |
| POST   | /api/posts/:postId/comments                   | Private         | Add a comment              |
| DELETE | /api/posts/:postId/comments/:commentId        | Private (owner) | Delete a comment           |

## Authentication Flow

1. User registers or logs in → server returns a JWT token.
2. Token is stored in the browser's `localStorage`.
3. Every subsequent request to a protected route includes `Authorization: Bearer <token>` header.
4. `auth.js` middleware verifies the token and attaches the user to `req.user`.
5. Only the post/comment owner can edit or delete their own content.

## Expected Outcome

This project demonstrates full-stack development skills including:
- RESTful API design with proper CRUD operations
- MongoDB schema design with relationships (User → Post → Comment)
- JWT authentication and authorization
- Content management with ownership-based permissions
- Frontend-backend integration without a frontend framework

## Author

Himanshu — AI Web Development Intern, InAmigos Foundation (via Internshala)
Student, Shri Vishwakarma Skill University
