# 🔗 URL Shortener & Analytics Platform

A production-ready full-stack URL shortening service with real-time analytics, built with modern technologies.

## 🚀 Tech Stack

**Backend:**
- Java 17 + Spring Boot 4.0
- Spring Security + JWT Authentication
- Spring Data JPA + Hibernate
- Microsoft SQL Server
- Redis (Caching & Rate Limiting)
- Docker
- Swagger / OpenAPI 3.0
- Spring Actuator + Prometheus

**Frontend:**
- React 18 + Vite
- Tailwind CSS v4
- React Router v6
- TanStack Query v5
- Axios

## ✨ Features

- 🔐 JWT-based authentication (register/login)
- 🔗 URL shortening with custom short codes
- ⏰ URL expiration support
- 📊 Click analytics (IP, user agent, referrer tracking)
- ⚡ Redis caching for fast redirects
- 📱 Responsive UI with dark theme
- 📖 Swagger API documentation
- 🐳 Docker support for Redis

## 🏗️ Architecture

```
[React Frontend] → [Spring Boot REST API] → [SQL Server]
                                          ↓
                                      [Redis Cache]
```

## 🛠️ Getting Started

### Prerequisites

- Java 17+
- Maven
- Microsoft SQL Server
- Docker (for Redis)
- Node.js 18+

### Backend Setup

1. Clone the repository

```bash
git clone https://github.com/Ahmetenesyensiz/url-shortener-api.git
cd url-shortener-api
```

2. Start Redis with Docker

```bash
docker-compose up -d
```

3. Configure database in `src/main/resources/application.properties`

```properties
spring.datasource.url=jdbc:sqlserver://localhost:1433;databaseName=urlshortener;...
spring.datasource.username=your_username
spring.datasource.password=your_password
```

4. Run the application

```bash
./mvnw spring-boot:run
```

5. API docs available at: `http://localhost:8080/swagger-ui.html`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register new user | ❌ |
| POST | /api/auth/login | Login | ❌ |
| POST | /api/urls | Create short URL | ✅ |
| GET | /api/urls | Get user's URLs | ✅ |
| GET | /api/urls/{id} | Get URL details | ✅ |
| DELETE | /api/urls/{id} | Delete URL | ✅ |
| GET | /{shortCode} | Redirect to original URL | ❌ |

## 📊 Analytics

Each click is tracked with:
- Timestamp
- IP Address
- User Agent (browser/device)
- Referrer URL

## 🔒 Security

- BCrypt password hashing
- JWT token authentication
- CORS configured for frontend
- Stateless session management
- Password validation (min 6 characters)
- Username validation (min 3 characters)

## 🎨 UI Features

- Modern dark theme (#0f172a background)
- Responsive design
- Copy to clipboard functionality
- Real-time URL statistics
- Form validation
- Error handling with user-friendly messages

## 📦 Project Structure

```
url-shortener/
├── src/main/java/com/urlshortener/
│   ├── config/          # Security, CORS, OpenAPI configs
│   ├── controller/      # REST controllers
│   ├── dto/            # Data transfer objects
│   ├── entity/         # JPA entities
│   ├── exception/      # Custom exceptions & handlers
│   ├── repository/     # JPA repositories
│   ├── security/       # JWT utilities & filters
│   └── service/        # Business logic
├── frontend/
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── context/    # Auth context
│   │   ├── pages/      # Page components
│   │   └── services/   # API services
│   └── package.json
├── docker-compose.yml
└── pom.xml
```

## 🚀 Deployment

### Backend (Spring Boot)

```bash
./mvnw clean package
java -jar target/url-shortener-0.0.1-SNAPSHOT.jar
```

### Frontend (React)

```bash
cd frontend
npm run build
# Deploy dist/ folder to your hosting service
```

## 🔧 Configuration

### JWT Configuration

Edit `application.properties`:

```properties
jwt.secret=your-secret-key-minimum-256-bits
jwt.expiration=86400000  # 24 hours in milliseconds
```

### Redis Configuration

```properties
spring.data.redis.host=localhost
spring.data.redis.port=6379
```

## 📝 Environment Variables

Create `.env` file in frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8080
```

## 🧪 Testing

```bash
# Backend tests
./mvnw test

# Frontend tests
cd frontend
npm run test
```

## 📄 License

MIT License

## 👨‍💻 Author

Ahmet Enes Yensiz

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if this project helped you!
