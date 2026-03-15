# Monotype

> *A short-form literary platform for poetry, flash fiction, and prose. Five hundred words. Not one more.*

---

## Why I Built This

I wanted a space on the internet that takes short-form writing seriously. Most platforms are built for long essays, threads, or social noise. Monotype is different — it gives writers a focused, distraction-free environment to share poetry, flash fiction, prose poems, and short stories within a strict 500-word limit. The constraint is the point. Every word has to earn its place.

I built Monotype from scratch as a full-stack project to demonstrate real-world product development — from database schema design to UI, authentication, media uploads, search, and deployment.

---

## Screenshots

### Home Page
![Home Page](screenshots/home.png)
*Hero section with weekly writing prompt and feed filters*

![Home Page - Additional View](screenshots/hero1.png)
*Additional view of the home page interface*

### Explore Page
![Explore Page](screenshots/explore.png)
*Full-text search with category and language filters*

### Write Page
![Write Page](screenshots/write.png)
*Rich text editor with formatting toolbar and word counter*

### Login Page
![Login Page](screenshots/login.png)
*Clean split-screen sign in*

### Register Page
![Register Page](screenshots/register.png)
*Account creation with literary copy*




---

## Live Demo

> Coming soon — currently running locally

---

## What It Does

- **Write and publish** poetry, short stories, prose poems, and flash fiction
- **Rich text editor** with bold, italic, underline, headings, blockquotes, and text alignment
- **500-word limit** enforced at both frontend and backend
- **Multi-language support** — write in Hindi, English, Tamil, Bengali, and more
- **Full-text search** to discover writers and topics
- **Filter by category and language** on the Explore page
- **Like and comment** on pieces you enjoy
- **Avatar upload** via Cloudinary
- **Draft management** — save work privately before publishing
- **User profiles** showcasing all published work and drafts
- **Weekly writing prompt** on the home page to inspire writers
- **Edit and delete** your own posts

---

## Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 18 + Vite | UI framework and build tool |
| Tailwind CSS v4 | Styling with custom literary theme |
| TipTap | Rich text editor |
| React Router v6 | Client-side routing |
| Axios | HTTP client |
| Cloudinary | Direct browser-to-CDN avatar uploads |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js + Express | REST API server |
| MongoDB Atlas + Mongoose | Database and ODM |
| JWT | Stateless authentication |
| Bcrypt | Password hashing |
| Joi | Request validation |
| Winston | Structured logging |
| Express Rate Limit | Abuse protection |

---

## Architecture

```
monotype/
├── Backend/                  # Node.js REST API
│   ├── config/               # Database, environment, Passport
│   ├── constants/            # Shared enums and limits
│   ├── controllers/          # Request handlers
│   ├── middlewares/          # Auth, validation, rate limiting, errors
│   ├── models/               # Mongoose schemas
│   │   ├── User.js
│   │   ├── Post.js           # contentHtml for rich text rendering
│   │   ├── Comment.js
│   │   └── Like.js
│   ├── routes/               # Express routers
│   ├── services/             # Business logic layer
│   └── utils/                # ApiError, asyncHandler, logger, mailer
│
└── frontend/                 # React + Vite SPA
    └── src/
        ├── components/
        │   ├── editor/       # TipTap rich text editor
        │   ├── form/         # Reusable form components
        │   ├── layout/       # Navbar, Footer, Layout
        │   └── post/         # PostCard, PostContent, LikeButton, Comments
        ├── context/          # AuthContext
        ├── hooks/            # useAuth, usePosts, useDebounce
        ├── pages/            # All page components
        ├── services/         # Axios API service layer
        └── utils/            # Constants, formatDate, wordCounter
```

---

## Database Design

```
users
  _id, username, email, password, googleId,
  bio, avatar, role, createdAt

posts
  _id, title, content, contentHtml, wordCount,
  category, language, author → users,
  isDraft, isHidden, likesCount, commentsCount,
  reportsCount, createdAt

comments
  _id, post → posts, author → users, body, createdAt

likes
  _id, user → users, post → posts, createdAt
  unique index: { user, post }
```

**Indexing strategy:**
- Text index on `{ title, content }` with title weighted 3x for search ranking
- Compound index `{ category, language }` for Explore page filters
- Compound index `{ author, isDraft }` for profile page queries
- `{ createdAt: -1 }` for default feed sort
- `language_override` set to prevent MongoDB text index errors with Hindi/Tamil content

---

## API Reference

### Auth
```
POST   /api/auth/register                Register with email and password
POST   /api/auth/login                   Login with email and password
GET    /api/auth/me                      Get current user (requires token)
```

### Posts
```
GET    /api/posts                  List posts (filter by category, language, search)
GET    /api/posts/:id              Get single post
POST   /api/posts                  Create post (auth required)
PATCH  /api/posts/:id              Update post (author only)
DELETE /api/posts/:id              Delete post (author only)
POST   /api/posts/:id/like         Toggle like (auth required)
POST   /api/posts/:id/report       Report post (auth required)
```

### Comments
```
GET    /api/posts/:id/comments     Get comments for a post
POST   /api/posts/:id/comments     Add comment (auth required)
DELETE /api/comments/:id           Delete comment (author only)
```

### Users
```
GET    /api/users/:id              Get user profile
GET    /api/users/:id/posts        Get user's published posts
GET    /api/users/:id/drafts       Get user's drafts (own profile only)
PATCH  /api/users/me/profile       Update bio and avatar
PATCH  /api/users/me/password      Change password
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/monotype.git
cd monotype
```

### 2. Backend setup
```bash
cd Backend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env
# Fill in your values in .env
npm run dev
```

### 4. Environment variables

**Backend `.env`:**
```bash
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_64_byte_hex_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000
BCRYPT_SALT_ROUNDS=12
SESSION_SECRET=your_session_secret
```

**Frontend `.env`:**
```bash
VITE_API_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

---

## Key Technical Decisions

**Why a 500-word limit?**
The constraint forces writers to be precise. It also keeps the platform fast — no paginated reading, no long scroll. Every piece fits on one screen.

**Why store both `content` and `contentHtml`?**
`content` is plain text used for word counting and full-text search indexing. `contentHtml` is the TipTap-generated HTML used for rendering formatted output. Separating them keeps the search index clean while preserving rich formatting.

**Why Cloudinary for avatars instead of backend file upload?**
Direct browser-to-Cloudinary upload removes the backend from the file handling entirely. No multer, no disk storage, no memory pressure. The backend only stores the returned URL string.

**Why denormalized `likesCount` and `commentsCount` on Post?**
Avoids expensive aggregation joins on every feed render. The trade-off is a slight write overhead on like/comment operations — worth it for read-heavy feed performance.

**Why `language_override` on the MongoDB text index?**
MongoDB's built-in text index tries to use the `language` field on each document for stemming. Hindi, Tamil, and most Indian languages are not supported — this caused `MongoServerError: language override unsupported: hi`. Setting `language_override: 'search_language'` tells MongoDB to look for a non-existent field, defaulting all documents to English stemming safely.

**Why JWT over sessions?**
JWT is stateless — the backend doesn't need to store session data. This means the API can scale horizontally without a shared session store. Every server instance can verify any token independently.

**Why separate service and controller layers?**
Controllers handle HTTP concerns only — parsing requests, sending responses. Services contain all business logic. This separation makes the code testable, reusable, and easier to reason about. A service function doesn't know or care whether it was called from an HTTP request or a background job.

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Feed with weekly prompt and category filters |
| Explore | `/explore` | Search and filter all published work |
| Post Details | `/post/:id` | Read a piece with likes and comments |
| Write | `/create` | Rich text editor to create new work |
| Profile | `/profile/:id` | Writer profile with published work and drafts |
| Settings | `/profile/edit` | Edit avatar, bio, and password |
| Login | `/login` | Sign in with email or Google |
| Register | `/register` | Create account |
| 404 | `*` | Not found page |

---

## Features Roadmap

- [ ] Edit post page
- [ ] Bookmarks — save posts to read later
- [ ] Follow writers — follow/unfollow authors
- [ ] Notifications — likes and comments on your work
- [ ] Reading time estimate on post cards
- [ ] Trending posts — most liked this week
- [ ] Related posts at bottom of each piece
- [ ] CI/CD pipeline with GitHub Actions
- [ ] Redis caching for feed performance
- [ ] Docker support

---

## What I Learned

- Designing a REST API with proper separation between controllers and services
- MongoDB indexing strategy for a read-heavy social platform
- Handling JWT authentication with Google OAuth as a parallel flow
- TipTap editor integration — storing both plain text and HTML
- Rate limiting, input validation with Joi, and centralized error handling
- Cloudinary direct upload pattern to offload media from the backend
- React context and custom hooks for clean state management
- Tailwind CSS theming with custom design tokens
- Debugging real MongoDB production errors with language-specific content

---

## Author

**Vivek Kumar Ray**
- GitHub: [@royvivi29](https://github.com/royvivi29)
- LinkedIn: [Vivek Kumar Ray](https://linkedin.com/in/vivek-ray-kumar)

---

## License

MIT — feel free to use this as inspiration for your own projects.

---

*Built with care for writers who believe every word counts.*