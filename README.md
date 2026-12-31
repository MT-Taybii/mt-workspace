# MT Workspace

<img width="1902" height="971" alt="MT Workspace Preview" src="https://github.com/user-attachments/assets/f7de0df9-df4d-4be5-a762-78ebc13d7134" />

**MT Workspace** is a personal workspace, portfolio, and full-stack software development project by **Muhammad Tayyab**.

The project aims to establish a professional digital identity, showcase projects and technical capabilities, and gradually evolve into a scalable software platform.

It is being developed using modern web technologies with a strong focus on clean architecture, security, performance, accessibility, SEO, and user experience.

---

## Project Overview

MT Workspace is more than a traditional portfolio website.

The long-term vision is to develop a professional digital platform that combines:

- Personal portfolio and professional identity.
- Project and skills showcase.
- Services and consultation opportunities.
- Secure authentication and user management.
- Admin dashboard and content management system.
- Client portal and future business features.
- Search Engine Optimization (SEO).
- AI Search Optimization (AIO/AEO/GEO).

The project is being developed step by step, starting with the frontend foundation and backend architecture.

---

## Technologies Used

### Frontend

- React
- JavaScript
- HTML5
- CSS3
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Nodemailer
- Winston
- Helmet
- CORS
- Cookie Parser

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Postman
- MongoDB Atlas

---

# Frontend Development

## 1. Project Setup

- React project initialized using Vite.
- Components organized into separate files.
- CSS separated for individual components.
- Basic frontend structure established.

## 2. Navbar

- Responsive navigation bar.
- Animated brand text cycling between `MT-TaYbii` and `Muhammad Tayyab`.
- Desktop navigation links.
- Mobile hamburger menu.
- Animated menu toggle.
- Separate `Navbar.css` stylesheet.

## 3. Hero Section

- Separate Hero component.
- Personal introduction.
- Profile image integration.
- Two call-to-action buttons:
  - View Projects
  - Contact Me
- Desktop layout with text on the left and image on the right.
- Responsive tablet and mobile layouts.
- CSS variables prepared for future Light and Dark theme support.
- Descriptive image filename and alt text.

## 4. Existing Frontend Components

- Navbar.jsx
- Hero.jsx
- About.jsx
- Skills.jsx

**Frontend Status:** Initial structure and core components are implemented. Further design, sections, interactions, and responsive improvements are planned.

---

# Backend Development

The backend is being developed using Node.js, Express.js, and MongoDB with a modular architecture.

## 1. Backend Foundation

- Express.js server setup.
- MongoDB Atlas connection using Mongoose.
- Environment variable configuration.
- Helmet security middleware.
- CORS configuration.
- Cookie Parser.
- Centralized error handling.
- Custom AppError utility.
- Async Handler utility.
- Standardized API response utility.
- Winston logging.
- Health check API.

## 2. Authentication System

The authentication module handles account registration, login, authentication, and token management.

### Registration

- User registration.
- Input validation.
- Duplicate email checking.
- Password hashing using bcrypt.
- User account creation.
- Email verification requirement.

### Login

- Email and password authentication.
- Password comparison using bcrypt.
- Account active status checking.
- Email verification status checking.
- JWT Access Token generation.
- Refresh Token generation.
- HTTP-only Refresh Token cookie.

### JWT Authentication

- JWT authentication middleware.
- Bearer token verification.
- User identification through JWT.
- Active account verification.
- Current authenticated user endpoint (`/me`).

### Refresh Token System

- Secure random Refresh Token generation.
- SHA-256 Refresh Token hashing.
- Refresh Token expiry.
- Refresh Token storage in MongoDB.
- Access Token renewal.
- Refresh Token rotation.
- Refresh Token revocation.
- Logout functionality.

## 3. Email Verification — Verification Link

- Secure random verification token generation.
- SHA-256 token hashing.
- Verification link expiry (10 minutes).
- HTML email template.
- Email delivery using Nodemailer.
- Email verification endpoint.
- Resend verification email functionality.
- Registration cleanup if email delivery fails.

## 4. Email Verification — OTP

Email OTP verification is being developed as an additional account verification method.

### Implemented

- Secure 6-digit OTP generation using Node.js Crypto.
- HMAC-SHA256 OTP hashing.
- OTP expiry configuration (5 minutes).
- Maximum OTP attempts configuration.
- OTP fields added to User Model.
- Repository methods for retrieving OTP fields.
- OTP generation during registration.
- Hashed OTP storage in MongoDB.
- Registration email updated to include:
  - Email verification link.
  - 6-digit verification OTP.

### Remaining Work

- Complete OTP verification flow.
- Resend verification with a new OTP.
- OTP attempt tracking and enforcement.
- OTP expiry validation.
- OTP verification service integration.
- OTP verification controller integration.
- OTP verification API route.
- Successful verification cleanup.
- Security testing.

**Important:** Email OTP verification is still under development and is not yet production-ready.

## 5. User Management

A separate User Management module is being developed to handle user-related operations independently from authentication.

### Module Responsibilities

- Centralized User Model.
- User data retrieval.
- User profile management.
- User information updates.
- User account management.
- User deletion.
- User validation.
- User repository and service separation.

### Architecture

The User Model is maintained inside the Users module and shared with the Authentication module.

This avoids maintaining multiple User Models and keeps user-related data centralized.

**Status:** Module structure created. Implementation is in progress.

---

# Backend Architecture

The backend follows a modular architecture with separation of responsibilities.

```text
backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── jwt.js
│   │   └── ...
│   │
│   ├── controllers/
│   │
│   ├── infrastructure/
│   │
│   ├── logs/
│   │
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── rateLimiters.js
│   │   └── ...
│   │
│   ├── modules/
│   │   │
│   │   ├── auth/
│   │   │   ├── auth.constants.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.repository.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.validation.js
│   │   │
│   │   ├── health/
│   │   │   ├── health.controller.js
│   │   │   └── health.routes.js
│   │   │
│   │   └── users/
│   │       ├── models/
│   │       │   └── user.model.js
│   │       ├── user.controller.js
│   │       ├── user.repository.js
│   │       ├── user.routes.js
│   │       ├── user.service.js
│   │       └── user.validation.js
│   │
│   ├── routes/
│   │
│   ├── shared/
│   │   └── utils/
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│
├── .env
├── .env.example
├── package.json
└── package-lock.json
```

**Architecture Notes:**

- `auth/` handles authentication and token-related operations.
- `users/` handles user data and profile management.
- `users/models/user.model.js` contains the centralized User Model.
- Authentication and User Management share the same User Model.
- `health/` handles backend health checks.
- `config/` contains application configurations.
- `middleware/` contains reusable Express middleware.
- `shared/` contains common utilities.
- `infrastructure/` contains external service integrations and infrastructure-related code.

*Note: This represents the current architecture. Additional files and modules may be added as development progresses.*

---

# Project Structure

```text
mt-workspace/
│
├── backend/
│   ├── src/
│   ├── tests/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   │   └── muhammad-tayyab-profile.jpeg
│   │   │
│   │   ├── component/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── Hero.jsx
│   │   │   ├── Hero.css
│   │   │   ├── About.jsx
│   │   │   └── Skills.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── README.md
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

# API Development Progress

The following table tracks backend API implementation.

| API Feature | Status |
|---|---|
| Health Check | Complete |
| User Registration | Implemented |
| User Login | Implemented |
| Email Link Verification | Implemented |
| Resend Verification Email | Implemented |
| JWT Authentication | Implemented |
| Current User (`/me`) | Implemented |
| Refresh Access Token | Implemented |
| Refresh Token Rotation | Implemented |
| Logout | Implemented |
| Email OTP Verification | In Progress |
| User Management APIs | In Progress |
| Forgot Password | Planned |
| Password Reset | Planned |
| Phone OTP Verification | Planned |
| Admin Authorization | Planned |
| Role-Based Access Control | Planned |

---

# SEO Strategy

SEO is a core part of MT Workspace from the beginning.

The objective is to improve online visibility and establish a recognizable professional identity across search engines and AI-powered search platforms.

## Target Search Queries

- Muhammad Tayyab
- Muhammad Tayyab Portfolio
- Tayyab Portfolio
- Web Developer Portfolio
- Frontend Developer Portfolio
- Backend Developer Portfolio
- Full Stack Developer Portfolio
- React Developer
- Software Engineer
- Software Development

## Planned SEO Improvements

- Unique page titles and meta descriptions.
- Proper H1, H2, and H3 heading hierarchy.
- Semantic HTML.
- Descriptive image filenames and alt attributes.
- XML sitemap.
- Robots.txt.
- Canonical URLs.
- Structured data and Schema.org.
- Open Graph metadata.
- Google Search Console integration.
- Bing Webmaster Tools integration.
- Content optimization.
- Internal linking.
- Performance optimization.

## AI Search Optimization

Future improvements will also focus on:

- AI Optimization (AIO).
- Answer Engine Optimization (AEO).
- Generative Engine Optimization (GEO).
- Search Experience Optimization (SXO).
- Structured professional identity information.
- Consistent brand information across official platforms.
- Content discoverability through AI-powered search.

**Note:** These are project goals. SEO and AI search optimization are still under development.

---

# Future Development Roadmap

## Frontend

- Complete Hero section design.
- Build About section.
- Create Skills and Technologies section.
- Develop Projects showcase.
- Add Services section.
- Create Contact section.
- Implement Light and Dark themes.
- Improve responsive design.
- Add modern UI animations and interactions.
- Improve accessibility and performance.

## Backend

- Complete Email OTP Verification.
- Complete User Management.
- Implement Forgot Password.
- Implement Password Reset.
- Add Phone Number Verification.
- Implement Phone OTP.
- Develop Admin Authorization.
- Implement Role-Based Access Control.
- Build Admin Dashboard APIs.
- Develop CMS APIs.
- Add project and content management.
- Add client management functionality.
- Implement testing and API documentation.

## Platform Features

- Admin-only Content Management System.
- Centralized Digital Identity Manager.
- Project management and showcase.
- Resume management.
- Skills and services management.
- Social media link management.
- Client portal.
- Consultation and meeting booking.
- Articles and blog management.
- Verified reviews.
- Future business and collaboration features.

---

# Project Vision

The long-term goal of MT Workspace is to establish **Muhammad Tayyab** as a recognizable professional identity online and gradually evolve the platform into a software business presence.

The website will showcase projects, skills, technologies, services, and professional experience without limiting the identity to a single programming language or technology.

The future direction is to build a scalable software platform with professional frontend design, secure backend architecture, content management, and modern AI-powered capabilities.

---

## Project Information

**Project:** MT Workspace

**Creator:** Muhammad Tayyab

**GitHub:** [MT-TaYbii](https://github.com/MT-Taybii)

**Portfolio:** [MT Workspace](https://mt-taybii.vercel.app/)

**Frontend:** React + Vite

**Backend:** Node.js + Express.js

**Database:** MongoDB

---

**Created and developed by Muhammad Tayyab.**
