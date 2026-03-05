# 🔧 User Management API — Backend

A production-ready **REST API** built with **FeathersJS** and **PostgreSQL** (via Knex.js) to power the User Management Dashboard. Supports full CRUD with soft-delete, validation hooks, and structured logging.

---

## 🌐 Base URL

```
http://localhost:3030
```

---

## ✨ Features

- 👥 **Full User CRUD** — Create, Read, Update via REST
- 🗑️ **Soft Delete** — PATCH `{ deleted: true }` instead of hard DELETE
- ✅ **Validation Hooks** — Server-side validation on all create/patch operations
- 🔒 **Security** — Helmet, CORS, input sanitization
- 📋 **Logging** — Winston structured logger
- 🏥 **Health Check** — `/health` endpoint for deployment platforms
- 🌱 **Seeding** — 10 sample users included for testing

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | FeathersJS + Express |
| Database | PostgreSQL |
| Query Builder | Knex.js |
| Validation | Custom FeathersJS Hooks |
| Logging | Winston |
| Security | Helmet + CORS |
| Dev Server | Nodemon |

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── migrations/
│   │   └── 20240101000000_create_users_table.js  # DB schema
│   ├── seeds/
│   │   └── 01_users.js                           # Sample data
│   ├── services/
│   │   ├── index.js                              # Service loader
│   │   └── users/
│   │       ├── users.service.js                  # Route + service logic
│   │       └── users.hooks.js                    # Validation & filters
│   ├── middleware/
│   │   └── errorHandler.js                       # Global error handler
│   ├── utils/
│   │   └── logger.js                             # Winston logger
│   ├── app.js                                    # App entry point
│   └── db.js                                     # Knex DB connection
├── knexfile.js                                   # DB config (all envs)
├── .env.example
├── .gitignore
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL >= 14
- npm >= 9

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/user-management-api.git
cd user-management-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the PostgreSQL database

**Using pgAdmin 4:**
- Open pgAdmin 4
- Right-click **Databases** → **Create** → **Database**
- Name it: `user_management` → Save

**Or using terminal:**
```bash
psql -U postgres -c "CREATE DATABASE user_management;"
```

### 4. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
NODE_ENV=development
PORT=3030

DB_CLIENT=pg
DB_HOST=localhost
DB_PORT=5432
DB_NAME=user_management
DB_USER=postgres
DB_PASSWORD=your_password_here

CORS_ORIGIN=http://localhost:3000
LOG_LEVEL=info
```

### 5. Run database migrations

```bash
npm run migrate
```

Expected output:
```
✅ Batch 1 run: 1 migrations
```

### 6. Seed sample data (optional)

```bash
npm run seed
```

Inserts 10 sample users for testing.

### 7. Start the server

```bash
# Development (hot reload)
npm run dev

# Production
npm start
```

Expected output:
```
✅ PostgreSQL connected successfully
🚀 FeathersJS API running on http://localhost:3030
```

---

## 📡 API Reference

### Users Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users` | Get all active users |
| `GET` | `/users?gender=Male` | Filter users by gender |
| `GET` | `/users/:id` | Get a single user by ID |
| `POST` | `/users` | Create a new user |
| `PATCH` | `/users/:id` | Update user fields |
| `PATCH` | `/users/:id` | Soft delete `{ "deleted": true }` |

### Query Parameters

| Param | Example | Description |
|-------|---------|-------------|
| `gender` | `?gender=Female` | Filter by gender |
| `$limit` | `?$limit=25` | Number of results |
| `$skip` | `?$skip=0` | Pagination offset |
| `$sort[created_at]` | `?$sort[created_at]=-1` | Sort descending |

### Health Check

```
GET /health
```

Response:
```json
{ "status": "ok", "db": "connected", "timestamp": "..." }
```

### Example: Create User

```json
POST /users
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "gender": "Female",
  "phone": "+1-555-0100",
  "role": "user"
}
```

### Example: Soft Delete

```json
PATCH /users/1
{
  "deleted": true
}
```

---

## 🗄️ Database Schema

```sql
CREATE TABLE users (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(255)  NOT NULL UNIQUE,
  gender      gender_type   NOT NULL DEFAULT 'Prefer not to say',
  phone       VARCHAR(20),
  avatar_url  VARCHAR(500),
  role        VARCHAR(50)   NOT NULL DEFAULT 'user',
  active      BOOLEAN       NOT NULL DEFAULT true,
  deleted     BOOLEAN       NOT NULL DEFAULT false,
  deleted_at  TIMESTAMP,
  created_at  TIMESTAMP     DEFAULT NOW(),
  updated_at  TIMESTAMP     DEFAULT NOW()
);
```

**Gender ENUM:** `Male`, `Female`, `Other`, `Prefer not to say`

---

## 🔧 Migration Commands

```bash
npm run migrate           # Run all pending migrations
npm run migrate:rollback  # Roll back last migration
npm run seed              # Insert sample data
```

---

## 🔌 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `development` |
| `PORT` | Server port | `3030` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_NAME` | Database name | `user_management` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | — |
| `CORS_ORIGIN` | Allowed frontend origin | `http://localhost:3000` |
| `LOG_LEVEL` | Winston log level | `info` |

---

## 🌍 Production Deployment

Set these environment variables on your platform:

```env
NODE_ENV=production
DATABASE_URL=postgresql://user:password@host:5432/dbname
PORT=3030
CORS_ORIGIN=https://your-frontend-domain.com
```

Then run migrations post-deploy:

```bash
npm run migrate
```

---

## 🔗 Related Repository

- 🎨 **Frontend:** [user-management-dashboard](https://github.com/joesheran02/user-management-dashboard/tree/master)
