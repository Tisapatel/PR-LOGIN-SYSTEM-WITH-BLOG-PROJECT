
# PR-LOGIN SYSTEM WITH BLOG PROJECT

A **professional Node.js + Express.js + MongoDB + Passport.js authentication system** with a fully functional **Blog Management System**.  
It includes **User Authentication, Profile Management, File Uploads, Cloudinary Integration, and Blog CRUD operations** with a modern and clean UI.

---

## 🚀 Features

- **User Authentication**
  - Signup, Login, Logout with Passport.js
  - Secure password hashing with bcrypt
  - Session-based authentication

- **Profile Management**
  - Upload & update avatar (stored on Cloudinary)
  - Edit user profile details

- **Blog System**
  - Create, Read, Update, Delete (CRUD) blog posts
  - Categories & author-based filtering
  - SEO-friendly blog URLs

- **Admin Controls**
  - Role-based access control (User / Admin)
  - Admin can manage categories & authors

- **UI & UX**
  - EJS templating engine
  - Bootstrap 5 responsive design
  - Flash messages for success & error alerts

- **File Uploads**
  - Multer for local uploads
  - Cloudinary for cloud storage

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ORM)
- **Authentication:** Passport.js (Local Strategy)
- **Templating Engine:** EJS
- **Styling:** Bootstrap 5, Custom CSS
- **File Uploads:** Multer + Cloudinary
- **Session Management:** express-session, connect-flash

---

## 📂 Project Structure

```
PR-LOGIN SYSTEM WITH BLOG PROJECT/
│── configs/          # Database & Cloudinary config
│── controllers/      # Route controllers (user, post, category)
│── middlewares/      # Auth, flash, upload, passport configs
│── models/           # Mongoose models (User, Post)
│── public/           # Static files (CSS, JS, Images)
│── routes/           # Express routes
│── views/            # EJS templates
│── index.js          # Main entry point
│── package.json      # Dependencies & scripts
│── .env              # Environment variables
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Tisapatel/PR-LOGIN-SYSTEM-WITH-BLOG-PROJECT
cd pr-login-blog
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Configure environment variables
Create a `.env` file in the root folder:
```
PORT=5000
MONGO_URI=your_mongo_connection_string
SESSION_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4️⃣ Run the project
```bash
npm start
```
Project will be live at **http://localhost:3000** 🚀

---

## 📸 Screenshots

### 🔐 Authentication
![Login Page](./public/screenshots/Login.png)
![Signup Page](./public/screenshots/Signup.png)

### 📝 Blog Webpage
![Blog Home](./public/screenshots/Home1.png)
![Blog Home](./public/screenshots/Home2.png)
![Blog Home](./public/screenshots/Home3.png)

### 👤 Profile Management
![Blog Create](./public/screenshots/AddBlog.png)

### 👤 Profile Management
![Profile Page](./public/screenshots/Profile.png)

---

## 🌍 Deployment

### Deploy on Render / Railway / Heroku

1. Push code to GitHub
2. Connect repo to hosting platform
3. Add environment variables in dashboard
4. Deploy 🚀

---

## 🤝 Contribution

Contributions are welcome!  
- Fork this repo  
- Create a new branch `feature-xyz`  
- Commit changes and push  
- Create a PR  

---


## 👨‍💻 Author

Developed by **Tisa Patel** ✨  


