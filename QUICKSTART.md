# Quick Start Guide - The Solve Hub

Get up and running in 5 minutes!

## Prerequisites Checklist
- [ ] Java 17 or higher installed (`java -version`)
- [ ] Node.js 18 or higher installed (`node -v`)
- [ ] PostgreSQL 14 or higher installed and running
- [ ] Maven installed (`mvn -v`)

## Step 1: Database Setup (2 minutes)

```bash
# Start PostgreSQL (if not running)
# On macOS with Homebrew:
brew services start postgresql

# On Linux:
sudo systemctl start postgresql

# On Windows, use pgAdmin or services

# Create database
psql -U postgres
CREATE DATABASE solvehub_db;
\q
```

## Step 2: Backend Setup (1 minute)

```bash
# Navigate to backend folder
cd solve-hub-backend

# Update application.properties with your PostgreSQL credentials
# Edit: src/main/resources/application.properties
# Change username and password if needed

# Run the backend
mvn spring-boot:run
```

✅ Backend should be running on http://localhost:8080

## Step 3: Frontend Setup (2 minutes)

```bash
# Open a new terminal
cd solve-hub-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

✅ Frontend should be running on http://localhost:5173

## Step 4: Test the Application

### Option A: Use the Web Interface

1. Open browser to `http://localhost:5173`
2. Click "Get Started"
3. Register as a SEEKER or PROVIDER
4. Explore the platform!

### Option B: Test with Postman

Import this collection or use these requests:

**1. Register a Seeker:**
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
    "name": "Test Seeker",
    "email": "seeker@test.com",
    "password": "password123",
    "role": "SEEKER"
}
```

**2. Register a Provider:**
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
    "name": "Test Provider",
    "email": "provider@test.com",
    "password": "password123",
    "role": "PROVIDER"
}
```

**3. Login:**
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
    "email": "seeker@test.com",
    "password": "password123"
}
```

Copy the `token` from the response!

**4. Create a Problem (use token from login):**
```
POST http://localhost:8080/api/problems
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
    "title": "Need help with mobile app",
    "description": "Looking for an experienced React Native developer",
    "category": "Technology",
    "budget": 3000
}
```

**5. Get all problems:**
```
GET http://localhost:8080/api/problems
```

**6. Submit a Proposal (login as provider first, use that token):**
```
POST http://localhost:8080/api/proposals
Authorization: Bearer PROVIDER_TOKEN_HERE
Content-Type: application/json

{
    "message": "I have 5 years of React Native experience",
    "estimatedCost": 2800,
    "timeline": "4 weeks",
    "problemId": 1
}
```

## Common Issues & Solutions

### Backend won't start
```bash
# Check if port 8080 is in use
lsof -i :8080  # macOS/Linux
netstat -ano | findstr :8080  # Windows

# If PostgreSQL connection fails
# 1. Check if PostgreSQL is running
# 2. Verify credentials in application.properties
# 3. Ensure database 'solvehub_db' exists
```

### Frontend won't start
```bash
# Clear npm cache and reinstall
rm -rf node_modules
npm cache clean --force
npm install

# Check if port 5173 is available
lsof -i :5173  # macOS/Linux
```

### CORS errors
```bash
# Make sure both frontend and backend are running
# Frontend: http://localhost:5173
# Backend: http://localhost:8080

# Check SecurityConfig.java has correct origins
```

## Next Steps

1. ✅ Create accounts for both SEEKER and PROVIDER roles
2. ✅ Post a problem as a SEEKER
3. ✅ Submit a proposal as a PROVIDER
4. ✅ View proposals on the problem details page
5. ✅ Explore the dashboard

## Development Workflow

**Backend changes:**
- Spring Boot DevTools auto-restarts on Java file changes
- Check terminal for compilation errors

**Frontend changes:**
- Vite provides instant hot module replacement
- Check browser console for errors

**Database changes:**
- Stop backend
- Modify entities
- Restart backend (Hibernate will update schema)

## Useful Commands

**Backend:**
```bash
# Build without running
mvn clean install

# Run tests
mvn test

# Package as JAR
mvn package
```

**Frontend:**
```bash
# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

**Database:**
```bash
# Connect to database
psql -U postgres -d solvehub_db

# List tables
\dt

# View table structure
\d users
\d problems
\d proposals
```

## Support

Need help? Check:
1. Main README.md for detailed documentation
2. Application logs in terminal
3. Browser console for frontend errors
4. PostgreSQL logs for database issues

Happy coding! 🚀
