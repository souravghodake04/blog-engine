# Dynamic Blog Engine

A lightweight, production-ready **Dynamic Blog Engine** built with **Node.js**, **Express**, and **Prisma ORM** backed by a local **SQLite** database.

---

## Live Preview

| Page | URL |
|------|-----|
| Create Post (Admin) | `http://localhost:3000/create.html` |
| View Post (Reader) | `http://localhost:3000/post.html?slug=your-slug` |
| API Health Check | `http://localhost:3000` |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| Prisma ORM v5 | Database client |
| SQLite | Local database |
| Vanilla JS | Frontend (no frameworks) |

---

## Project Structure

```
blog-engine/
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── dev.db               # SQLite database (auto-generated)
│   └── migrations/          # Migration history
├── public/
│   ├── create.html          # Admin form to create posts
│   └── post.html            # Reader page to view posts
├── src/
│   ├── db.js                # Prisma client singleton
│   ├── helpers/
│   │   └── slugify.js       # Slug generation utility
│   └── routes/
│       └── posts.js         # API route handlers
├── index.js                 # Express app entry point
├── .env                     # Environment variables
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
└── README.md                # Project documentation
```

---

## Local Setup & Installation

### Prerequisites

Make sure you have **Node.js v16+** installed:

```bash
node --version
npm --version
```

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/blog-engine.git
cd blog-engine
```

---

### Step 2 — Install Dependencies

```bash
npm install
```

---

### Step 3 — Configure Environment

Create a `.env` file in the root directory:

```env
DATABASE_URL="file:./dev.db"
```

---

### Step 4 — Run Database Migration

This creates the local SQLite database and applies the schema:

```bash
npx prisma migrate dev --name init
```

---

### Step 5 — Generate Prisma Client

```bash
npx prisma generate
```

---

### Step 6 — Start the Server

```bash
node index.js
```

Server runs at: **`http://localhost:3000`**

---

## API Endpoints

### POST `/api/posts` — Create a Post

**Request:**
```http
POST http://localhost:3000/api/posts
Content-Type: application/json

{
  "title": "My First Post",
  "image": "https://picsum.photos/800/400",
  "description": "This is my first blog post content."
}
```

**Success Response (201):**
```json
{
  "message": "Post created successfully.",
  "post": {
    "id": "uuid-here",
    "title": "My First Post",
    "slug": "my-first-post",
    "image": "https://picsum.photos/800/400",
    "description": "This is my first blog post content.",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**

| Status | Reason |
|--------|--------|
| 400 | Missing required fields |
| 409 | Duplicate slug (title already exists) |
| 500 | Internal server error |

---

### GET `/api/posts` — Get All Posts

```http
GET http://localhost:3000/api/posts
```

**Success Response (200):**
```json
{
  "posts": [
    {
      "id": "uuid-here",
      "title": "My First Post",
      "slug": "my-first-post",
      "image": "https://picsum.photos/800/400",
      "description": "Post content here.",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### GET `/api/posts/:slug` — Get Post by Slug

```http
GET http://localhost:3000/api/posts/my-first-post
```

**Success Response (200):**
```json
{
  "message": "Post retrieved successfully.",
  "post": {
    "id": "uuid-here",
    "title": "My First Post",
    "slug": "my-first-post",
    "image": "https://picsum.photos/800/400",
    "description": "Post content here.",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "error": "Not Found",
  "message": "Post not found"
}
```

---

## Database Schema

```prisma
model Post {
  id          String   @id @default(uuid())
  title       String
  slug        String   @unique
  image       String
  description String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

---

## Slug Generation

Titles are automatically converted to URL-safe slugs:

```javascript
function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')  // Remove special characters
    .replace(/\s+/g, '-')           // Spaces to hyphens
    .replace(/-+/g, '-');           // Remove duplicate hyphens
}
```

**Examples:**
```
"Hello World!"        →  "hello-world"
"My First Post"       →  "my-first-post"
"Web Developer 2024"  →  "web-developer-2024"
```

---

## Frontend Pages

### Admin Form — Create Post
```
http://localhost:3000/create.html
```
Features:
- Live slug preview as you type
- Character counter on description
- Loading spinner during submission
- Toast notifications (success / error / conflict)
- Field validation with error messages
- Clear button to reset the form

### Reader Page — View Post
```
http://localhost:3000/post.html?slug=your-post-slug
```
Features:
- Skeleton loading animation
- Hero image with hover zoom effect
- Publish date and read time
- Copy link button
- Clean 404 error state

---

## Useful Commands

| Command | Description |
|---------|-------------|
| `node index.js` | Start the server |
| `npx prisma studio` | Open visual database browser |
| `npx prisma migrate dev` | Apply schema changes |
| `npx prisma generate` | Regenerate Prisma client |

---

## Visual Database Browser

To inspect your database visually:

```bash
npx prisma studio
```

Opens at: `http://localhost:5555`

---

## Implementation Notes

- Prisma v5 used for full SQLite compatibility
- Prisma client is a singleton in `src/db.js` to prevent connection pool issues
- Slug collisions return HTTP 409 with a descriptive message
- Static HTML files served via `express.static`
- No frontend framework required — pure HTML, CSS, JavaScript

