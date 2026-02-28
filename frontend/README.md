# URL Shortener Frontend

Modern React frontend for URL Shortener application built with Vite, Tailwind CSS, and React Query.

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM v6** - Client-side routing
- **Axios** - HTTP client
- **TanStack Query (React Query v5)** - Server state management
- **React Context API** - Authentication state management

## Features

- User authentication (register/login) with JWT
- Create shortened URLs with optional custom codes
- Set expiration dates for URLs
- View all your shortened URLs
- Copy short URLs to clipboard
- Delete URLs
- Analytics dashboard for URL statistics
- Responsive design with dark theme

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running on http://localhost:8080

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at http://localhost:5173

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar
│   ├── UrlCard.jsx         # URL display card
│   └── ProtectedRoute.jsx  # Route guard
├── context/
│   └── AuthContext.jsx     # Authentication context
├── pages/
│   ├── LoginPage.jsx       # Login page
│   ├── RegisterPage.jsx    # Registration page
│   ├── DashboardPage.jsx   # Main dashboard
│   └── AnalyticsPage.jsx   # Analytics view
├── services/
│   ├── api.js              # Axios instance
│   ├── authService.js      # Auth API calls
│   └── urlService.js       # URL API calls
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## API Integration

The frontend connects to the Spring Boot backend at `http://localhost:8080`. All authenticated requests include the JWT token in the Authorization header.

### Endpoints Used

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/urls` - Get user's URLs
- `POST /api/urls` - Create short URL
- `GET /api/urls/{id}` - Get URL details
- `DELETE /api/urls/{id}` - Delete URL

## Authentication

JWT tokens are stored in localStorage and automatically included in API requests via Axios interceptors. Users are redirected to login on 401 responses.

## Color Scheme

- Background: `#0f172a` (slate-900)
- Primary: `#3b82f6` (blue-500)
- Cards: `#1e293b` (slate-800)
- Borders: `#334155` (slate-700)

## Development

```bash
# Run dev server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build
```
