
# MT Workspace
<img width="1902" height="971" alt="image" src="https://github.com/user-attachments/assets/f7de0df9-df4d-4be5-a762-78ebc13d7134" />

A personal workspace and portfolio project by **Muhammad Tayyab**.

MT Workspace is a full-stack web project currently under development. Its goal is to build a professional online identity, showcase projects and skills, provide digital services, and create opportunities for professional collaboration.

The project is being developed using modern frontend and backend technologies, with a strong focus on scalability, security, performance, SEO, and user experience.

## About the Project

MT Workspace is more than a personal portfolio. Its long-term vision is to become a complete professional platform and the foundation for the future **TaYbii Software Company**.

The main focus includes:

- Search Engine Optimization (SEO)
- Responsive web design
- Performance optimization
- Accessibility
- User experience
- Secure backend architecture
- Scalable application structure
- Professional online presence

## Technologies Used

### Frontend
- React
- JavaScript
- CSS
- Vite
- HTML5

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Development Tools
- Git
- GitHub
- Visual Studio Code
- npm

## Current Progress

### 1. Project Setup
- React project initialized with Vite.
- Frontend and backend separated into dedicated directories.
- Components organized into separate files.
- Basic backend architecture established.

### 2. Navbar
- Responsive navigation bar.
- Animated brand text cycling between `MT-TaYbii` and `Muhammad Tayyab`.
- Desktop navigation links.
- Mobile hamburger menu.
- Animated menu toggle.
- Separate `Navbar.css` stylesheet.

### 3. Hero Section
- Created a separate Hero component.
- Added personal introduction.
- Added profile image.
- Two call-to-action buttons:
  - View Projects
  - Contact Me
- Desktop layout with text on the left and image on the right.
- Responsive tablet and mobile layouts.
- CSS variables prepared for future Light and Dark theme support.
- Descriptive image filename and alt text.

### 4. About and Skills
- Separate About component.
- Separate Skills component.
- Component-based structure for future improvements.

### 5. Backend Setup
- Node.js and Express.js backend initialized.
- MongoDB connection configured using Mongoose.
- Environment variables managed through `.env`.
- Helmet configured for HTTP security headers.
- CORS configured for frontend communication.
- JSON request parsing enabled.
- Cookie parsing middleware configured.

### 6. API Development
- Created a Health API endpoint.
- Connected frontend with backend using Fetch API.
- Configured frontend API URL through environment variables.
- Verified frontend-to-backend communication.

### 7. Error Handling
- Created a reusable `AppError` class.
- Implemented custom 404 Not Found middleware.
- Implemented centralized error handling middleware.
- Created reusable `asyncHandler` utility.
- Tested asynchronous error handling.

## Project Structure

```text
mt-workspace/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── healthController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │
│   ├── routes/
│   │   └── healthRoutes.js
│   │
│   ├── utils/
│   │   ├── AppError.js
│   │   └── asyncHandler.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── component/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Navbar.css
│   │   │   ├── Hero.jsx
│   │   │   ├── Hero.css
│   │   │   ├── About.jsx
│   │   │   └── Skills.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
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

## SEO Strategy

SEO is a core part of this project from the beginning.

The target is to improve visibility across relevant search queries, including:

- Muhammad Tayyab
- Muhammad Tayyab Portfolio
- Tayyab Portfolio
- Web Developer Portfolio
- Frontend Developer Portfolio
- Backend Developer Portfolio
- Full Stack Developer Portfolio
- Web Development
- React Developer
- Software Engineer

Planned SEO improvements:

- Unique page titles and meta descriptions.
- Proper H1, H2 and H3 heading hierarchy.
- Semantic HTML.
- Descriptive image filenames and alt attributes.
- XML sitemap.
- Robots.txt.
- Canonical URLs.
- Structured data.
- Open Graph metadata.
- Google Search Console integration.
- Content optimization for relevant search queries.

**Note:** These are project goals. SEO implementation is still in progress.

## Future Development

### Frontend
- Complete Hero section design.
- Improve About and Skills sections.
- Build Projects showcase.
- Add Services section.
- Create Contact section.
- Implement Light and Dark themes.
- Improve responsive design and accessibility.

### Backend
- Complete database architecture.
- Implement secure owner-only authentication.
- Develop Admin CMS.
- Create dynamic content management APIs.
- Add project, skills, services and resume management.
- Implement proper validation and security.
- Add automated testing.

### Platform Features
- Client portal.
- Meeting booking system.
- Built-in video meetings.
- Articles and blog management.
- Verified client reviews.
- Admin dashboard.

## Project Vision

The long-term goal of MT Workspace is to establish **Muhammad Tayyab** as a recognizable professional identity online.

The platform will showcase skills, projects, technologies, services and professional experience without limiting the identity to a single programming language or technology.

It will also serve as the foundation for building **TaYbii Software Company**.

---

**Created by Muhammad Tayyab**

GitHub: [MT-TaYbii](https://github.com/MT-Taybii)

Portfolio: [MT Workspace](https://mt-taybii.vercel.app/)(https://github.com/MT-Taybii)

Portfolio: [MT Workspace](https://mt-taybii.vercel.app/)
