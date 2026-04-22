# 📚 Book Club App

A web application to manage, share, and comment your favorite books. The goal is to create a space where you can interact and express your ideas and though as you go through the chapters of the books you are reading. 

- Backend: Go + Gin + PostgreSQL
- Frontend: React + Vite (inside `book-club-app/`)

---

## 🚀 Features
- Add and browse books
- Track the books you have read and the ones you want to read
- Comment on each chapter of the books that you are reading

---

## 🏗 Architecture

React Frontend
      │
      ▼
Go REST API
      │
      ▼
PostgreSQL Database

---

## 🛠 Tech Stack
**Frontend**
- React (Create React App)
- Capacitor (mobile builds)

**Backend**
- Go (REST API)
- Swagger API documentation

**Database**
- PostgreSQL

**Infrastructure**
- Docker
- Docker Compose
- Azure deployment

## 📝 Documentation
[Database Schema](https://dbdiagram.io/d/BookClub-68bc7d4961a46d388ec627de)

---

## 🔐 Environment Variables

The backend uses environment variables for configuration such as database credentials and API keys.

For local development, create a .env file in the root of the project.

```bash
cp .env.example .env
```

### 2. Backend setup (Go)
#### 🐳 Run the backend

- `DB_*`: database connection used by backend and compose
- `ALLOWED_ORIGINS`: local frontend origins (default includes Vite and CRA ports)
- `PORT`: backend port (default `5000`)
- `SWAGGER_HOST` and `SWAGGER_SCHEMES`: runtime Swagger host/scheme values

### 2) Start backend + database (Docker)

```bash
docker compose up --build
```

Health check:

- [http://localhost:5000/health](http://localhost:5000/health)

Swagger:

- [http://localhost:5000/swagger/index.html](http://localhost:5000/swagger/index.html)

### 3) Configure and start frontend

```bash
cd book-club-app
cp .env.example .env
npm install
npm run dev
```

### Running as a Mobile App (Capacitor)
The frontend can be packaged as an iOS/Android app using Capacitor.

Run from root:

```bash
npm install @capacitor/core @capacitor/cli
npx cap init "BookClub" com.app.bookclub
```

Add platforms:
```
npx cap add ios
npx cap add android
```

Make sure capacitor.config.json has "webDir": "build".

Building & syncing
Whenever you change the frontend:

```bash
cd book-club-app
npm run build
```

Opening native projects
```bash
npx cap open ios     # opens in Xcode (Mac only)
npx cap open android # opens in Android Studio
```

## Notes

- Run npm commands for the frontend only inside `book-club-app/`.
- `GOOGLE_BOOKS_API_KEY` is required to use Google Books search endpoints.
- Database schema reference: [dbdiagram](https://dbdiagram.io/d/BookClub-68bc7d4961a46d388ec627de)