# The Solve Hub 🚀

A full-stack digital marketplace connecting problem seekers with solution providers. Built with Spring Boot, React, and PostgreSQL.

## 📋 Features

### For Problem Seekers
- Post problems for free
- View and compare multiple proposals
- Track problem status (Open/Closed)
- Close problems when satisfied

### For Solution Providers
- Browse open problems
- Submit detailed proposals with cost and timeline
- Track submitted proposals
- Build reputation

### Platform Features
- JWT-based authentication
- Role-based access control (Seeker/Provider/Admin)
- Real-time proposal tracking
- Responsive modern UI

## 🛠️ Tech Stack

### Backend
- Spring Boot 3.2.0
- Spring Security (JWT)
- Spring Data JPA
- PostgreSQL
- Lombok

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios
- React Router

## 📁 Project Structure

```
solve-hub/
├── solve-hub-backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/solvehub/
│   │       │   ├── config/
│   │       │   │   └── SecurityConfig.java
│   │       │   ├── controller/
│   │       │   │   ├── AuthController.java
│   │       │   │   ├── ProblemController.java
│   │       │   │   └── ProposalController.java
│   │       │   ├── dto/
│   │       │   │   ├── AuthResponse.java
│   │       │   │   ├── LoginRequest.java
│   │       │   │   ├── RegisterRequest.java
│   │       │   │   ├── ProblemRequest.java
│   │       │   │   └── ProposalRequest.java
│   │       │   ├── entity/
│   │       │   │   ├── User.java
│   │       │   │   ├── Problem.java
│   │       │   │   └── Proposal.java
│   │       │   ├── repository/
│   │       │   │   ├── UserRepository.java
│   │       │   │   ├── ProblemRepository.java
│   │       │   │   └── ProposalRepository.java
│   │       │   ├── security/
│   │       │   │   ├── JwtUtil.java
│   │       │   │   ├── JwtAuthenticationFilter.java
│   │       │   │   └── CustomUserDetailsService.java
│   │       │   ├── service/
│   │       │   │   ├── AuthService.java
│   │       │   │   ├── ProblemService.java
│   │       │   │   └── ProposalService.java
│   │       │   └── SolveHubApplication.java
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
│
└── solve-hub-frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ProblemCard.jsx
    │   │   └── ProposalModal.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── ProblemDetails.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env
```

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Problems Table
```sql
CREATE TABLE problems (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    budget DECIMAL(10,2),
    deadline TIMESTAMP,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    created_by_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by_id) REFERENCES users(id)
);
```

### Proposals Table
```sql
CREATE TABLE proposals (
    id BIGSERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    estimated_cost DECIMAL(10,2) NOT NULL,
    timeline VARCHAR(100) NOT NULL,
    problem_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (problem_id) REFERENCES problems(id),
    FOREIGN KEY (provider_id) REFERENCES users(id)
);
```

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- PostgreSQL 14+
- Maven

### Backend Setup

1. **Create PostgreSQL Database**
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE solvehub_db;

# Exit
\q
```

2. **Configure Database**
Edit `solve-hub-backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/solvehub_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

3. **Build and Run Backend**
```bash
cd solve-hub-backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
```bash
cd solve-hub-frontend
npm install
```

2. **Configure Environment**
Edit `.env` file (already created):
```env
VITE_API_URL=http://localhost:8080/api
```

3. **Run Frontend**
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register - Register new user
POST /api/auth/login    - Login user
```

### Problems
```
GET    /api/problems          - Get all problems
GET    /api/problems?status=open - Get open problems
GET    /api/problems/{id}     - Get problem by ID
POST   /api/problems          - Create problem (SEEKER only)
PUT    /api/problems/{id}/close - Close problem (Owner only)
GET    /api/problems/my-problems - Get user's problems (SEEKER only)
```

### Proposals
```
POST /api/proposals               - Submit proposal (PROVIDER only)
GET  /api/proposals/problem/{id}  - Get proposals for problem
GET  /api/proposals/my-proposals  - Get user's proposals (PROVIDER only)
```

## 🧪 Testing the Application

### 1. Test with Postman

**Register a Seeker:**
```json
POST http://localhost:8080/api/auth/register
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "SEEKER"
}
```

**Register a Provider:**
```json
POST http://localhost:8080/api/auth/register
{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "password123",
    "role": "PROVIDER"
}
```

**Login:**
```json
POST http://localhost:8080/api/auth/login
{
    "email": "john@example.com",
    "password": "password123"
}
```

Copy the token from response and add to headers:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Create Problem (as Seeker):**
```json
POST http://localhost:8080/api/problems
{
    "title": "Need a mobile app",
    "description": "Looking for a developer to build iOS app",
    "category": "Technology",
    "budget": 5000,
    "deadline": "2024-12-31T23:59:59"
}
```

**Submit Proposal (as Provider):**
```json
POST http://localhost:8080/api/proposals
{
    "message": "I can build this app with React Native",
    "estimatedCost": 4500,
    "timeline": "6 weeks",
    "problemId": 1
}
```

### 2. Test with Frontend

1. Navigate to `http://localhost:5173`
2. Click "Get Started" to register
3. Choose role (Seeker or Provider)
4. Login and explore the dashboard
5. Test posting problems (as Seeker) or submitting proposals (as Provider)

## 🎨 UI Features

- **Modern glassmorphism design** with backdrop blur effects
- **Gradient text** and buttons for visual appeal
- **Responsive layout** works on mobile, tablet, and desktop
- **Smooth animations** and transitions
- **Dark theme** with purple/pink gradient accents
- **Loading states** for better UX

## 🔒 Security Features

- JWT token authentication
- Password encryption with BCrypt
- Role-based authorization
- CORS configuration for frontend
- Protected routes on both frontend and backend

## 📝 Development Tips

1. **Backend Development:**
   - Use Spring Boot DevTools for hot reload
   - Check logs in terminal for debugging
   - Use Postman to test API endpoints

2. **Frontend Development:**
   - Vite provides hot module replacement
   - Check browser console for errors
   - Use React DevTools for component debugging

3. **Database:**
   - Use pgAdmin for visual database management
   - Check application logs for SQL queries
   - Data persists between restarts

## 🐛 Troubleshooting

**Backend won't start:**
- Check if PostgreSQL is running
- Verify database credentials in application.properties
- Ensure port 8080 is not in use

**Frontend won't connect:**
- Verify backend is running on port 8080
- Check CORS configuration in SecurityConfig
- Ensure .env file has correct API URL

**Database errors:**
- Run `mvn clean install` to rebuild
- Check if database exists
- Verify PostgreSQL connection

## 🚀 Deployment

### Backend (Heroku/Railway)
1. Add PostgreSQL addon
2. Update application.properties for production database
3. Build with `mvn clean package`
4. Deploy JAR file

### Frontend (Vercel/Netlify)
1. Update .env with production API URL
2. Build with `npm run build`
3. Deploy dist folder

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributing

Feel free to fork, modify, and submit pull requests!

## 📧 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using Spring Boot and React
