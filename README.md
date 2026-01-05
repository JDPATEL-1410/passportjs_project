# Blog Authentication System

A complete **LOGIN & BLOG SYSTEM** built with Node.js, Express.js, MongoDB, and Passport.js featuring session-based authentication and full CRUD operations for blog posts.

## 🚀 Features

### Authentication System

- ✅ User Registration with password hashing (bcrypt)
- ✅ User Login with Passport.js Local Strategy
- ✅ User Logout with session management
- ✅ Session-based authentication using cookies
- ✅ Flash messages for user feedback

### Authorization

- ✅ Protected routes (only logged-in users can create blogs)
- ✅ Author-only editing (users can only edit their own blogs)
- ✅ Author-only deletion (users can only delete their own blogs)
- ✅ Public blog viewing (anyone can read blogs)

### Blog System

- ✅ Create blog posts
- ✅ Read all blogs
- ✅ Read single blog
- ✅ Update blog (author only)
- ✅ Delete blog (author only)
- ✅ Author information display

### UI/UX

- ✅ Minimal, aesthetic, modern design
- ✅ Neutral color palette (white, off-white, light gray, black)
- ✅ Soft shadows and rounded corners
- ✅ Card-based layouts
- ✅ Responsive design
- ✅ Clean typography

## 🛠️ Tech Stack

**Backend:**

- Node.js
- Express.js
- MongoDB with Mongoose
- Passport.js (Local Strategy)
- express-session
- bcrypt
- cookie-parser
- connect-mongo

**Frontend:**

- EJS templating engine
- Pure CSS (NO gradients)
- Responsive design

## 📁 Project Structure

```
blog-auth-app/
│
├── config/
│   ├── db.js                 # MongoDB connection
│   └── passport.js           # Passport configuration
│
├── models/
│   ├── User.js              # User model
│   └── Blog.js              # Blog model
│
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   └── blogRoutes.js        # Blog CRUD routes
│
├── middleware/
│   └── isAuthenticated.js   # Auth middleware
│
├── views/
│   ├── partials/
│   │   ├── navbar.ejs       # Navigation bar
│   │   └── footer.ejs       # Footer
│   │
│   ├── auth/
│   │   ├── login.ejs        # Login page
│   │   └── register.ejs     # Registration page
│   │
│   ├── blogs/
│   │   ├── index.ejs        # All blogs
│   │   ├── new.ejs          # Create blog
│   │   ├── show.ejs         # Single blog
│   │   └── edit.ejs         # Edit blog
│   │
│   └── home.ejs             # Home page
│
├── public/
│   └── css/
│       └── style.css        # Stylesheet
│
├── app.js                   # Main application
├── package.json             # Dependencies
├── .env                     # Environment variables
└── .gitignore              # Git ignore file
```

## 📦 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- MongoDB Compass (optional, for GUI)

### Step 1: Clone or Download the Project

```bash
cd c:\Users\yashp\Desktop\wOrK\Node.js\Passportjs
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:

- express
- mongoose
- passport & passport-local
- bcrypt
- express-session & connect-mongo
- ejs
- cookie-parser
- connect-flash
- dotenv
- method-override

### Step 3: Configure Environment Variables

The `.env` file is already created. Update it with your MongoDB connection string:

```env
# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/blog-auth-system

# Session Secret (Change this in production!)
SESSION_SECRET=your-super-secret-key-change-this-in-production

# Server Port
PORT=3000
```

### Step 4: Setup MongoDB

#### Option A: Local MongoDB

1. Install MongoDB on your system
2. Start MongoDB service:

   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

3. Use the default connection string: `mongodb://localhost:27017/blog-auth-system`

#### Option B: MongoDB Compass

1. Download and install [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Open MongoDB Compass
3. Connect to your local MongoDB:
   - Connection String: `mongodb://localhost:27017`
4. The database `blog-auth-system` will be created automatically when you run the app

#### Option C: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string (replace `<password>` with your actual password)
4. Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:<password>@cluster.mongodb.net/blog-auth-system?retryWrites=true&w=majority
   ```

### Step 5: Run the Application

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

The server will start on `http://localhost:3000`

## 🎯 Usage

### 1. Register a New User

- Navigate to `http://localhost:3000/register`
- Fill in username, email, and password
- Click "Register"

### 2. Login

- Navigate to `http://localhost:3000/login`
- Enter your email and password
- Click "Login"

### 3. Create a Blog

- After logging in, click "Create Blog" in the navbar
- Fill in title, description, and content
- Click "Publish Blog"

### 4. View All Blogs

- Navigate to `http://localhost:3000/blogs`
- Browse all published blogs
- Click "Read More" to view full blog

### 5. Edit Your Blog

- Open your blog post
- Click "Edit Blog" (only visible if you're the author)
- Update the content
- Click "Update Blog"

### 6. Delete Your Blog

- Open your blog post
- Click "Delete Blog" (only visible if you're the author)
- Confirm deletion

## 🔒 Security Features

- **Password Hashing**: All passwords are hashed using bcrypt with 10 salt rounds
- **Session Management**: Sessions stored securely in MongoDB
- **Authentication Middleware**: Protected routes require login
- **Authorization Checks**: Users can only edit/delete their own blogs
- **Input Validation**: Form validation on both client and server side

## 📝 API Endpoints

### Authentication Routes

| Method | Endpoint    | Description            | Protected |
| ------ | ----------- | ---------------------- | --------- |
| GET    | `/register` | Show registration form | No        |
| POST   | `/register` | Create new user        | No        |
| GET    | `/login`    | Show login form        | No        |
| POST   | `/login`    | Authenticate user      | No        |
| GET    | `/logout`   | Logout user            | Yes       |

### Blog Routes

| Method | Endpoint          | Description      | Protected    |
| ------ | ----------------- | ---------------- | ------------ |
| GET    | `/blogs`          | List all blogs   | No           |
| GET    | `/blogs/new`      | Show create form | Yes          |
| POST   | `/blogs`          | Create new blog  | Yes          |
| GET    | `/blogs/:id`      | Show single blog | No           |
| GET    | `/blogs/:id/edit` | Show edit form   | Yes (Author) |
| PUT    | `/blogs/:id`      | Update blog      | Yes (Author) |
| DELETE | `/blogs/:id`      | Delete blog      | Yes (Author) |

## 🗄️ Database Models

### User Model

```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date
}
```

### Blog Model

```javascript
{
  title: String (required),
  description: String (required),
  content: String (required),
  author: ObjectId (ref: User),
  createdAt: Date
}
```

## 🎨 Design Principles

- **Minimal Design**: Clean, uncluttered interface
- **Neutral Colors**: White, off-white, light gray, black
- **No Gradients**: Solid colors only
- **Soft Shadows**: Subtle depth with box-shadows
- **Rounded Corners**: Modern, friendly appearance
- **Card-Based Layout**: Organized content presentation
- **Responsive**: Works on all screen sizes

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution**: Make sure MongoDB is running. Start MongoDB service or check your connection string.

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution**: Change the PORT in `.env` file or kill the process using port 3000.

### Session Secret Warning

```
Warning: connect.session() MemoryStore is not designed for production
```

**Solution**: This is normal. We're using connect-mongo for production-ready session storage.

## 📄 License

ISC

## 👨‍💻 Author

**Yash Patel**

---

**Built with ❤️ using Node.js, Express, MongoDB & Passport.js**
