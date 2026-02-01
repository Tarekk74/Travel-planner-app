# 🌍 Travel Planner Application

A comprehensive full-stack travel planning application that allows users to explore destinations, manage wishlists, and plan their dream trips. Built with **Spring Boot** backend and **Angular** frontend, featuring role-based access control and RESTful API integration.

---
## ✨ Features

### User Features
- **User Authentication & Authorization**: Secure JWT-based authentication system
- **Destination Browse**: Explore travel destinations with detailed information
- **Wishlist Management**: Save and manage favorite destinations
- **Country Information**: Integration with REST Countries API for real-time country data
- **Responsive Design**: Mobile-first, fully responsive user interface
- **Role-Based Access**: Different permissions for users and administrators

### Admin Features
- **Destination Management**: Full CRUD operations for destinations
- **User Management**: View and manage registered users
- **Content Moderation**: Review and approve user-generated content

### Technical Features
- **RESTful API**: Clean, well-documented REST endpoints
- **JWT Security**: Stateless authentication with token-based security
- **Exception Handling**: Global exception handling with meaningful error responses
- **Loading Indicators**: User-friendly loading states during async operations
- **Form Validation**: Client and server-side validation
- **Interceptors**: HTTP interceptors for JWT injection and error handling

---

## 🛠 Technology Stack

### Backend
- **Java 17+**
- **Spring Boot 3.x**
  - Spring Web
  - Spring Security
  - Spring Data JPA
- **Database**: MySQL / PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **API Client**: OpenFeign / RestTemplate
- **Build Tool**: Maven
- **External API**: REST Countries API

### Frontend
- **Angular 17+**
- **TypeScript**
- **RxJS**: Reactive programming
- **Angular Router**: Client-side routing
- **Angular Forms**: Reactive forms
- **SCSS**: Advanced styling
- **HTTP Client**: Angular HttpClient

### DevOps & Tools
- **Git**: Version control
- **Maven**: Dependency management
- **NPM**: Package management
- **IntelliJ IDEA / VS Code**: Development IDEs

---
## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Tarekk74/Travel-planner-app.git
cd Travel-planner-app
```

### 2. Backend Setup

#### Configure Database

Create a database and update `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/travel_planner_db
    username: your_username
    password: your_password
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true

jwt:
  secret: your-secret-key-here
  expiration: 86400000  # 24 hours in milliseconds
```

#### Build and Run Backend

```bash
# Navigate to project root
cd Travel-planner-app

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend will start at: `http://localhost:8080`

### 3. Frontend Setup

#### Install Dependencies

```bash
# Install Angular dependencies
npm install
```

#### Configure Environment

Update `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

#### Run Frontend

```bash
# Start development server
ng serve

# Or with specific port
ng serve --port 4200
```

The frontend will start at: `http://localhost:4200`

### 4. Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:8080/api
- **Swagger Documentation** (if enabled): http://localhost:8080/swagger-ui.html

---

## 🏗 Architecture

### Backend Architecture
```
┌─────────────────────────────────────────────┐
│           Presentation Layer                │
│  (Controllers - REST Endpoints)             │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Service Layer                     │
│  (Business Logic & Validation)              │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Data Access Layer                 │
│  (Repositories - JPA)                       │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Database                          │
│  (MySQL / PostgreSQL)                       │
└─────────────────────────────────────────────┘
```

### Frontend Architecture
```
┌─────────────────────────────────────────────┐
│           Components                        │
│  (UI Components & Templates)                │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Services                          │
│  (HTTP Calls & State Management)            │
└─────────────────┬───────────────────────────┘
                  │
┌─────────────────▼───────────────────────────┐
│           Guards & Interceptors             │
│  (Auth Guards, JWT Interceptor)             │
└─────────────────────────────────────────────┘
```

---

## 📂 Project Structure

### Backend Structure

```
src/main/java/com/travelplanner/
├── config/                    # Configuration classes
│   ├── SecurityConfig.java
│   ├── RestTemplateConfig.java
│   └── RestCountriesFeignConfig.java
├── controller/                # REST Controllers
│   ├── AuthenticationController.java
│   ├── DestinationController.java
│   ├── AdminDestinationController.java
│   ├── WishlistController.java
│   └── UserController.java
├── dto/                       # Data Transfer Objects
│   ├── AuthRequest.java
│   ├── AuthResponse.java
│   ├── DestinationRequest.java
│   ├── DestinationResponse.java
│   └── UserRequest.java
├── entity/                    # JPA Entities
│   ├── User.java
│   ├── Destination.java
│   ├── WishlistItem.java
│   └── Role.java
├── repository/                # JPA Repositories
│   ├── UserRepository.java
│   ├── DestinationRepository.java
│   └── WishlistRepository.java
├── service/                   # Business Logic
│   ├── AuthenticationService.java
│   ├── DestinationService.java
│   ├── AdminDestinationService.java
│   ├── WishlistService.java
│   └── UserService.java
├── security/                  # Security Components
│   ├── JwtTokenProvider.java
│   ├── JwtAuthenticationFilter.java
│   ├── CustomUserDetailsService.java
│   └── UserPrincipal.java
├── exception/                 # Exception Handling
│   ├── GlobalExceptionHandler.java
│   ├── ResourceNotFoundException.java
│   ├── ResourceAlreadyExistsException.java
│   └── BusinessException.java
├── mapper/                    # Entity-DTO Mappers
│   ├── DestinationMapper.java
│   └── UserMapper.java
└── client/                    # External API Clients
    └── RestCountriesClient.java
```

### Frontend Structure

```
src/
├── app/
│   ├── core/                  # Core module (singleton services)
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   ├── interceptors/
│   │   │   ├── jwt.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   │   │   └── loading.interceptor.ts
│   │   ├── models/
│   │   │   ├── user.model.ts
│   │   │   ├── destination.model.ts
│   │   │   └── wishlist.model.ts
│   │   └── services/
│   │       ├── auth.service.ts
│   │       ├── destination.service.ts
│   │       ├── wishlist.service.ts
│   │       └── token.service.ts
│   ├── features/              # Feature modules
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   └── destinations/
│   │       ├── destination-list/
│   │       ├── destination-detail/
│   │       ├── destination-form/
│   │       └── wishlist/
│   ├── shared/                # Shared module
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   └── loading-spinner/
│   │   ├── directives/
│   │   │   └── has-role.directive.ts
│   │   └── pipes/
│   │       └── truncate.pipe.ts
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts
├── assets/                    # Static assets
│   └── styles/
│       ├── _variables.scss
│       └── _mixins.scss
├── environments/              # Environment configs
│   ├── environment.ts
│   └── environment.prod.ts
└── styles.scss               # Global styles
```

---
