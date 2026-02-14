# The Solve Hub - Architecture Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Home      │  │   Dashboard  │  │   Problem    │      │
│  │    Page      │  │     Page     │  │   Details    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                          │                                   │
│                 ┌────────▼────────┐                         │
│                 │  AuthContext    │                         │
│                 │  (JWT Storage)  │                         │
│                 └────────┬────────┘                         │
│                          │                                   │
│                 ┌────────▼────────┐                         │
│                 │   Axios API     │                         │
│                 │   (HTTP Client) │                         │
│                 └────────┬────────┘                         │
└──────────────────────────┼──────────────────────────────────┘
                           │
                    HTTP + JWT Token
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                  API LAYER (Spring Boot)                     │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Security Filter Chain                    │   │
│  │  ┌──────────────────┐  ┌────────────────────────┐   │   │
│  │  │ JWT Auth Filter  │→ │  Security Config       │   │   │
│  │  └──────────────────┘  └────────────────────────┘   │   │
│  └────────────────┬─────────────────────────────────────┘   │
│                   │                                          │
│  ┌────────────────▼─────────────────────────────────────┐   │
│  │                    Controllers                        │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐      │   │
│  │  │   Auth   │  │ Problem  │  │   Proposal   │      │   │
│  │  │Controller│  │Controller│  │  Controller  │      │   │
│  │  └────┬─────┘  └────┬─────┘  └──────┬───────┘      │   │
│  └───────┼─────────────┼────────────────┼──────────────┘   │
│          │             │                │                   │
│  ┌───────▼─────────────▼────────────────▼──────────────┐   │
│  │                    Services                          │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐      │   │
│  │  │   Auth   │  │ Problem  │  │   Proposal   │      │   │
│  │  │ Service  │  │ Service  │  │   Service    │      │   │
│  │  └────┬─────┘  └────┬─────┘  └──────┬───────┘      │   │
│  └───────┼─────────────┼────────────────┼──────────────┘   │
│          │             │                │                   │
│  ┌───────▼─────────────▼────────────────▼──────────────┐   │
│  │                 Repositories (JPA)                   │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐      │   │
│  │  │   User   │  │ Problem  │  │   Proposal   │      │   │
│  │  │   Repo   │  │   Repo   │  │     Repo     │      │   │
│  │  └────┬─────┘  └────┬─────┘  └──────┬───────┘      │   │
│  └───────┼─────────────┼────────────────┼──────────────┘   │
└──────────┼─────────────┼────────────────┼──────────────────┘
           │             │                │
           │      JPA/Hibernate           │
           │             │                │
┌──────────▼─────────────▼────────────────▼──────────────────┐
│                  DATABASE LAYER (PostgreSQL)                │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐             │
│  │  users   │  │ problems │  │  proposals   │             │
│  └──────────┘  └──────────┘  └──────────────┘             │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Registration Flow
```
User → Register Page → AuthContext.register() 
→ POST /api/auth/register → AuthController 
→ AuthService → UserRepository → Database
→ JWT Token Generated → Stored in LocalStorage
```

### 2. Problem Creation Flow (Seeker)
```
Seeker → Dashboard → Post Problem Form 
→ POST /api/problems (with JWT) → JwtAuthFilter (validates token)
→ ProblemController → ProblemService → ProblemRepository → Database
→ Problem Created → Dashboard Updated
```

### 3. Proposal Submission Flow (Provider)
```
Provider → Problem Details → Submit Proposal 
→ POST /api/proposals (with JWT) → JwtAuthFilter (validates token)
→ ProposalController → ProposalService → ProposalRepository → Database
→ Proposal Created → Problem Details Updated
```

## Security Architecture

### Authentication Flow
1. User submits credentials to `/api/auth/login`
2. AuthService validates credentials using BCrypt
3. If valid, JwtUtil generates JWT token
4. Token returned to client with user data
5. Client stores token in localStorage

### Authorization Flow
1. Client includes token in `Authorization: Bearer <token>` header
2. JwtAuthenticationFilter intercepts request
3. Extracts and validates JWT token
4. Loads user details from database
5. Sets SecurityContext with authenticated user
6. Controller methods check roles using `@PreAuthorize`

## Database Schema Relationships

```
┌──────────────────┐
│      users       │
│   id (PK)       │◄────┐
│   name          │     │
│   email         │     │
│   password      │     │
│   role          │     │
└──────────────────┘     │
         │               │
         │ created_by_id │
         │               │
┌────────▼──────────┐    │
│     problems      │    │
│   id (PK)        │◄───┤
│   title          │    │
│   description    │    │
│   category       │    │
│   budget         │    │
│   deadline       │    │
│   status         │    │
│   created_by_id  │    │
└──────────────────┘    │
         │               │
         │ problem_id    │
         │               │
┌────────▼──────────┐    │
│    proposals      │    │
│   id (PK)        │    │
│   message        │    │
│   estimated_cost │    │
│   timeline       │    │
│   problem_id     │────┘
│   provider_id    │────┐
└──────────────────┘    │
                        │
         ┌──────────────┘
         │ provider_id
         │
         ▼
   (references users.id)
```

## Component Hierarchy (Frontend)

```
App
├── AuthProvider (Context)
│   └── Router
│       ├── Navbar
│       └── Routes
│           ├── Home
│           │   └── ProblemCard (multiple)
│           ├── Login
│           ├── Register
│           ├── Dashboard
│           │   ├── ProblemCard (seeker view)
│           │   └── ProposalList (provider view)
│           └── ProblemDetails
│               ├── ProblemInfo
│               ├── ProposalList
│               └── ProposalModal
```

## API Endpoints Summary

### Public Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/problems` - Get all problems
- `GET /api/problems/{id}` - Get problem details
- `GET /api/proposals/problem/{id}` - Get proposals for problem

### Protected Endpoints (SEEKER)
- `POST /api/problems` - Create problem
- `GET /api/problems/my-problems` - Get user's problems
- `PUT /api/problems/{id}/close` - Close problem

### Protected Endpoints (PROVIDER)
- `POST /api/proposals` - Submit proposal
- `GET /api/proposals/my-proposals` - Get user's proposals

## State Management

### Frontend State (React Context)
```javascript
AuthContext {
  user: {
    userId: number,
    name: string,
    email: string,
    role: 'SEEKER' | 'PROVIDER' | 'ADMIN'
  },
  token: string,
  isAuthenticated: boolean,
  login: (email, password) => Promise,
  register: (name, email, password, role) => Promise,
  logout: () => void
}
```

### Backend State (Spring Security)
```java
SecurityContext {
  Authentication {
    principal: UserDetails,
    credentials: null,
    authorities: List<GrantedAuthority>
  }
}
```

## Key Design Patterns

### Backend
- **Repository Pattern**: Data access abstraction
- **Service Layer Pattern**: Business logic separation
- **DTO Pattern**: Data transfer between layers
- **Dependency Injection**: Loose coupling via Spring
- **Filter Pattern**: JWT authentication filter

### Frontend
- **Context Pattern**: Global state management
- **Component Composition**: Reusable UI components
- **Protected Routes**: Authorization guards
- **Custom Hooks**: useAuth for authentication
- **Axios Interceptors**: Token management

## Technology Stack Details

### Backend Dependencies
```xml
- Spring Boot Starter Web
- Spring Boot Starter Data JPA
- Spring Boot Starter Security
- Spring Boot Starter Validation
- PostgreSQL Driver
- JJWT (JWT Library)
- Lombok (Code Generation)
```

### Frontend Dependencies
```json
- React 18 (UI Library)
- React Router DOM (Routing)
- Axios (HTTP Client)
- Tailwind CSS (Styling)
- Vite (Build Tool)
```

## Performance Considerations

1. **Database Indexing**: Indexes on foreign keys and frequently queried fields
2. **Lazy Loading**: JPA relationships configured for optimal loading
3. **Connection Pooling**: HikariCP (default in Spring Boot)
4. **JWT Stateless**: No server-side session storage
5. **Frontend Code Splitting**: Vite automatic chunk splitting

## Security Best Practices Implemented

1. ✅ Password hashing with BCrypt
2. ✅ JWT token-based authentication
3. ✅ CORS configuration for frontend
4. ✅ Role-based authorization
5. ✅ SQL injection prevention (JPA/Hibernate)
6. ✅ XSS protection (React escaping)
7. ✅ CSRF disabled (stateless API)
8. ✅ Secure HTTP headers

## Scalability Considerations

### Horizontal Scaling
- Stateless backend enables multiple instances
- JWT tokens eliminate session affinity requirements
- Database connection pooling per instance

### Database Optimization
- Proper indexing strategy
- Query optimization with JPA
- Consider read replicas for high traffic

### Caching Strategy (Future)
- Redis for frequently accessed data
- Cache problem listings
- Cache user sessions

## Deployment Architecture

```
┌─────────────────────┐
│   Frontend (Vercel) │
│   React SPA         │
└──────────┬──────────┘
           │ HTTPS
           ▼
┌─────────────────────┐
│ Backend (Railway)   │
│ Spring Boot         │
└──────────┬──────────┘
           │ JDBC
           ▼
┌─────────────────────┐
│ Database (Railway)  │
│ PostgreSQL          │
└─────────────────────┘
```

## Monitoring and Logging

### Backend Logging
- Spring Boot Actuator (optional)
- Logback configuration
- Debug logs for development
- Error logs for production

### Frontend Logging
- Console logs in development
- Error boundary for React errors
- Network request logging via Axios interceptors

---

This architecture provides:
- **Separation of Concerns**: Clear layer separation
- **Maintainability**: Well-organized code structure
- **Security**: Industry-standard authentication
- **Scalability**: Stateless design for horizontal scaling
- **Testability**: Loosely coupled components
