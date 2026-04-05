# Learning Management System (LMS) - Complete Documentation

**Last Updated**: April 6, 2026  
**Project Location**: `d:\codes`  
**Status**: Active Development

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Workspace Structure](#workspace-structure)
4. [Backend (Spring Boot API)](#backend-spring-boot-api)
5. [Frontend (Web Application)](#frontend-web-application)
6. [Database Configuration](#database-configuration)
7. [Build Tool & Maven](#build-tool--maven)
8. [API Endpoints](#api-endpoints)
9. [File Upload Configuration](#file-upload-configuration)
10. [Project Setup & Installation](#project-setup--installation)
11. [Building & Running the Project](#building--running-the-project)
12. [Development Workflow](#development-workflow)
13. [System Architecture](#system-architecture)
14. [Features & Modules](#features--modules)
15. [Configuration Details](#configuration-details)
16. [Security Considerations](#security-considerations)
17. [Troubleshooting](#troubleshooting)
18. [Project Dependencies](#project-dependencies)

---

## 🎯 PROJECT OVERVIEW

This workspace contains a **complete Learning Management System (LMS)** application designed as an educational platform for course management, student assessments, and instructor collaboration.

### Key Characteristics:
- **Full-Stack Application**: Includes backend API and frontend UI
- **Modern Tech Stack**: Spring Boot 3.5.7 with Java 25
- **Database**: PostgreSQL for persistent storage
- **Multi-User Support**: Admin, Mentor, and Student roles
- **Course Management**: Complete course lifecycle management
- **Assessment System**: Quizzes and final assessments
- **Multimedia Support**: Video lectures and resource uploads
- **Certificate Generation**: Automated certificate creation
- **Large File Handling**: Supports up to 500MB file uploads

---

## 🛠️ TECHNOLOGY STACK

### Backend Stack:
| Component | Version | Purpose |
|-----------|---------|---------|
| **Java** | 25 (LTS) | Application runtime |
| **Spring Boot** | 3.5.7 | Framework for REST API |
| **Spring Data JPA** | 3.5.7 | Database ORM |
| **PostgreSQL** | 15+ | Relational database |
| **Maven** | 3.9.11 | Build automation |
| **Lombok** | 1.18.30 | Code boilerplate reduction |
| **Jackson** | Latest | JSON processing |

### Frontend Stack:
| Technology | Purpose |
|-----------|---------|
| **HTML5** | Page structure and markup |
| **CSS3** | Styling and layout |
| **JavaScript** | Client-side interactivity |
| **REST API Integration** | Backend communication |

### Development Tools:
- Apache Maven 3.9.11 (included in workspace)
- Spring Boot Maven Plugin
- JPA/Hibernate ORM

---

## 📁 WORKSPACE STRUCTURE

```
d:\codes/
├── README.md                          # This comprehensive documentation
├── WORKSPACE_REPORT.md                # Technical workspace analysis
├── REST_API_USAGE_REPORT.md           # API endpoints documentation
├── API_QUICK_REFERENCE.md             # Quick API reference guide
│
├── apache-maven-3.9.11/               # Maven build tool (standalone installation)
│   ├── bin/                           # Maven executables (mvn.cmd for Windows)
│   ├── conf/                          # Maven configuration (settings.xml)
│   ├── lib/                           # Maven libraries and dependencies
│   └── LICENSE, NOTICE, README.txt    # Maven project files
│
├── backend/                           # Spring Boot Backend Application
│   ├── pom.xml                        # Maven project configuration
│   ├── HELP.md                        # Backend setup documentation
│   ├── mvnw / mvnw.cmd                # Maven wrapper (Windows compatible)
│   │
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/      # Source code (controllers, services, entities)
│   │   │   └── resources/
│   │   │       ├── application.properties  # Database and server config
│   │   │       └── static/            # Static resources (CSS, JS, images)
│   │   └── test/
│   │       └── java/                  # Unit tests
│   │
│   ├── target/                        # Compiled output and build artifacts
│   │   ├── classes/                   # Compiled Java classes
│   │   ├── generated-sources/         # Auto-generated source files
│   │   └── test-classes/              # Compiled test classes
│   │
│   ├── data/
│   │   ├── courses.json               # Sample course data
│   │   └── results.json               # Sample test results
│   │
│   └── uploads/                       # User-uploaded files
│       ├── images/                    # Course images
│       ├── videos/                    # Course video files
│       └── notes/                     # Student notes
│
└── INTERNSHIP/                        # Frontend Web Application
    ├── landing.html / landing.js      # Landing page & authentication
    ├── registration.html / registration.js # User registration
    ├── signup.html / signup.js        # Sign-up page
    ├── forget-password.html / forget-password.js  # Password recovery
    │
    ├── admin-dashboard.html / admin-dashboard.js          # Admin panel
    ├── admin-dashboard.css            # Admin dashboard styling
    │
    ├── mentor-dashboard.html / mentor-dashboard.js        # Mentor panel
    ├── mentor-dashboard.css           # Mentor dashboard styling
    │
    ├── mycourse.html / mycourse.js    # My courses page
    ├── mycourse.css                   # My courses styling
    │
    ├── courses01.html / courses01.js  # Course catalog/listing
    ├── courses01.css                  # Course listing styling
    │
    ├── quiz.html / quiz.js            # Quiz interface
    ├── quiz.css                       # Quiz styling
    │
    ├── final_assessment.html / final_assessment.js  # Final assessment page
    ├── final_assessment.css           # Assessment styling
    │
    ├── explain1.html / explain1.js    # Course explanation/details
    ├── explain1.css                   # Explanation page styling
    │
    ├── certificate.html / certificate.js  # Certificate display
    └── certificate.css                # Certificate styling
```

---

## 🔧 BACKEND (SPRING BOOT API)

### Project Details:
- **Group ID**: `com.example`
- **Artifact ID**: `backend`
- **Version**: `0.0.1-SNAPSHOT`
- **Java Version**: 25 (Latest LTS)
- **Spring Boot Version**: 3.5.7

### Directory Breakdown:

#### **src/main/java/com/example/**
Contains all backend source code organized into:
- **Controllers**: Handle HTTP requests and routing
- **Services**: Business logic implementation
- **Entities**: JPA entity classes (models)
- **Repositories**: Database access layer
- **DTOs**: Data transfer objects
- **Configurations**: Spring configuration classes
- **Utils**: Utility and helper classes

#### **src/main/resources/**
Contains application configuration and resources:
- **application.properties**: Server and database configuration
- **static/**: Static web resources (CSS, JS, images)

#### **src/test/java/**
Unit and integration tests for the backend application

#### **target/**
Maven build output directory (generated, not source):
- `classes/`: Compiled Java bytecode
- `generated-sources/`: Auto-generated source files
- `test-classes/`: Compiled test classes

#### **data/**
Sample data files:
- `courses.json`: Pre-configured course data
- `results.json`: Sample assessment results

#### **uploads/**
Storage for user-generated content:
- `images/`: Course and profile images
- `videos/`: Course video files
- `notes/`: Student note attachments

### Key Dependencies:

```xml
<!-- Web Framework -->
<dependency>spring-boot-starter-web</dependency>

<!-- Database & ORM -->
<dependency>spring-boot-starter-data-jpa</dependency>

<!-- JSON Processing -->
<dependency>jackson-databind</dependency>

<!-- Code Generation Reduction -->
<dependency>lombok (1.18.30)</dependency>

<!-- Other Required Dependencies -->
Spring Boot Starter Test
PostgreSQL JDBC Driver
Hibernate Core
```

---

## 🎨 FRONTEND (WEB APPLICATION)

### Project Structure:
Located in `INTERNSHIP/` directory, consists of HTML, CSS, and JavaScript files organized by functionality.

### Page Components:

#### **Authentication & User Management**
| File | Purpose |
|------|---------|
| `landing.html / landing.js` | Landing page with login form |
| `registration.html / registration.js` | User registration page |
| `signup.html / signup.js` | Alternative sign-up interface |
| `forget-password.html / forget-password.js` | Password recovery functionality |

#### **Admin Dashboard**
| File | Purpose |
|------|---------|
| `admin-dashboard.html` | Admin dashboard layout |
| `admin-dashboard.css` | Dashboard styling |
| `admin-dashboard.js` | Admin functionality (user management, course approval) |

**Admin Capabilities**:
- View all users and courses
- Approve/reject courses
- Manage user accounts
- Monitor system activity

#### **Mentor Dashboard**
| File | Purpose |
|------|---------|
| `mentor-dashboard.html` | Mentor dashboard layout |
| `mentor-dashboard.css` | Dashboard styling |
| `mentor-dashboard.js` | Mentor functionality |

#### **Course Management**
| File | Purpose |
|------|---------|
| `courses01.html / courses01.js` | Course catalog and listing |
| `courses01.css` | Course listing styling |
| `mycourse.html / mycourse.js` | Student's enrolled courses |
| `mycourse.css` | My courses styling |

#### **Assessment & Evaluation**
| File | Purpose |
|------|---------|
| `quiz.html / quiz.js` | Quiz interface and questions |
| `quiz.css` | Quiz styling |
| `final_assessment.html / final_assessment.js` | Final assessment page |
| `final_assessment.css` | Assessment styling |

#### **Course Content**
| File | Purpose |
|------|---------|
| `explain1.html / explain1.js` | Course explanation and details |
| `explain1.css` | Course content styling |

#### **Certificates**
| File | Purpose |
|------|---------|
| `certificate.html / certificate.js` | Certificate generation/display |
| `certificate.css` | Certificate styling |

### Frontend Communication:
The frontend communicates with the backend using **REST API calls** (15+ active endpoints):
- Authentication APIs
- Course management APIs
- User management APIs
- Quiz and assessment APIs
- Certificate APIs

---

## 🗄️ DATABASE CONFIGURATION

### Database Type: PostgreSQL

### Connection Details (from application.properties):
```properties
Server: localhost
Port: 5432
Database: lmsdb
Username: postgres
Password: KA52Y
```

### Database Configuration:

```properties
# JDBC Connection URL
spring.datasource.url=jdbc:postgresql://localhost:5432/lmsdb

# Credentials
spring.datasource.username=postgres
spring.datasource.password=KA52Y

# Hibernate/JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

### Key Configuration Explained:
- **ddl-auto=update**: Automatically updates database schema on startup
- **show-sql=true**: Logs all SQL queries to console
- **format_sql=true**: Formats SQL queries for readability
- **PostgreSQLDialect**: Uses PostgreSQL-specific SQL syntax

### Database Setup Prerequisites:
1. PostgreSQL 15+ must be installed
2. Create database named `lmsdb`
3. Ensure user `postgres` with password `KA52Y` exists
4. Port 5432 must be accessible

---

## 📦 BUILD TOOL & MAVEN

### Apache Maven 3.9.11

Maven is included in the workspace at `apache-maven-3.9.11/`

### Maven Directory Structure:
```
apache-maven-3.9.11/
├── bin/
│   ├── mvn.cmd         # Windows executable
│   ├── mvn             # Unix/Linux executable
│   └── mvnDebug        # Debug mode executable
│
├── conf/
│   ├── settings.xml    # Global Maven configuration
│   └── toolchains.xml  # Java toolchain definitions
│
├── lib/                # Maven core libraries and dependencies
└── boot/               # Class loader libraries
```

### Maven Wrapper Alternative:
The backend project also includes Maven Wrapper:
- `mvnw` (Unix/Linux)
- `mvnw.cmd` (Windows)

These wrappers download and cache the Maven version specified in `.mvn/` directory.

### Key Maven Features in Project:
- **Parent POM**: Inherits from Spring Boot starter parent (3.5.7)
- **Dependency Management**: Automatic version resolution
- **Build Profiles**: Development, testing, production configurations
- **Maven Plugins**: Compiler, test runners, build image tools

---

## 📡 API ENDPOINTS

### Backend Server:
- **Host**: localhost
- **Port**: 8080
- **Base URL**: `http://localhost:8080`

### API Endpoints Summary (15+ Active Endpoints):

#### **1. Authentication**
```
POST /api/auth/login
├─ Purpose: User login
├─ Frontend File: landing.js
└─ Response: Authentication token
```

#### **2. Course Management** (5 Endpoints)
```
GET /api/courses/{id}
├─ Purpose: Get course details
├─ Frontend: courses01.js, mycourse.js
└─ Response: Course details with content

GET /api/courses
├─ Purpose: List all courses
├─ Frontend: admin-dashboard.js
└─ Response: Array of courses

GET /api/admin/course/status/pending
├─ Purpose: Get pending course approvals
├─ Frontend: admin-dashboard.js
└─ Response: Unapproved courses

PUT /api/admin/course/{id}/approve
├─ Purpose: Approve/reject course
├─ Frontend: admin-dashboard.js
└─ Response: Updated course status

DELETE /api/courses/{id}
├─ Purpose: Delete course
├─ Frontend: admin-dashboard.js
└─ Response: Success/error message
```

#### **3. User Management** (4 Endpoints)
```
GET /api/admin/users
├─ Purpose: List all users
├─ Frontend: admin-dashboard.js
└─ Response: Array of users

GET /api/admin/users/{id}
├─ Purpose: Get specific user details
├─ Frontend: admin-dashboard.js
└─ Response: User information

POST /api/admin/users
├─ Purpose: Create new user
├─ Frontend: admin-dashboard.js
└─ Response: Created user

DELETE /api/admin/users/{id}
├─ Purpose: Delete user account
├─ Frontend: admin-dashboard.js
└─ Response: Success/error message
```

#### **4. Quiz & Assessment** (5+ Endpoints)
```
GET /api/quizzes/{courseId}
├─ Purpose: Get course quizzes
├─ Frontend: quiz.js
└─ Response: Quiz list

POST /api/quiz/submit
├─ Purpose: Submit quiz answers
├─ Frontend: quiz.js
└─ Response: Score and feedback

GET /api/assessments/final
├─ Purpose: Get final assessment
├─ Frontend: final_assessment.js
└─ Response: Assessment questions

POST /api/assessment/submit
├─ Purpose: Submit final assessment
├─ Frontend: final_assessment.js
└─ Response: Results and score

GET /api/certificate/{userId}
├─ Purpose: Get certificate
├─ Frontend: certificate.js
└─ Response: Certificate data
```

---

## 📤 FILE UPLOAD CONFIGURATION

### Upload Limits (from application.properties):
```properties
spring.servlet.multipart.max-file-size=500MB
spring.servlet.multipart.max-request-size=500MB
spring.servlet.multipart.enabled=true
```

### Key Configuration:
- **Maximum File Size**: 500 MB per file
- **Maximum Request Size**: 500 MB per request
- **Multi-part Upload**: Enabled for file uploads

### Upload Directory Structure (backend/uploads/):
```
uploads/
├── images/          # Course thumbnails, profile pictures
├── videos/          # Course video files
└── notes/           # Student study notes and documents
    └── 1/           # Organized by user/course ID
```

### Supported Upload Types:
- **Images**: PNG, JPG, GIF, WebP
- **Videos**: MP4, WebM, OGG
- **Documents**: PDF, DOC, DOCX, TXT

---

## 🚀 PROJECT SETUP & INSTALLATION

### Prerequisites:
1. **Java Development Kit (JDK) 25** (LTS recommended)
   - Download from: https://www.oracle.com/java/technologies/downloads/
   - Verify: `java -version`

2. **PostgreSQL 15+**
   - Download from: https://www.postgresql.org/download/
   - Ensure port 5432 is available

3. **Apache Maven** (included in workspace)
   - Or use Maven Wrapper (mvnw.cmd)

### Installation Steps:

#### **Step 1: Set Up PostgreSQL Database**
```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE lmsdb;

-- Verify creation
\l
```

#### **Step 2: Configure Java PATH (if needed)**
```powershell
# Windows PowerShell - Set JAVA_HOME
$env:JAVA_HOME = "C:\Program Files\Java\jdk-25"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

# Verify
java -version
```

#### **Step 3: Configure Maven PATH (Optional)**
```powershell
# If using standalone Maven from workspace
$env:MAVEN_HOME = "d:\codes\apache-maven-3.9.11"
$env:PATH = "$env:MAVEN_HOME\bin;$env:PATH"

# Or use Maven Wrapper (recommended)
cd d:\codes\backend
```

#### **Step 4: Verify Database Connection**
Edit `backend/src/main/resources/application.properties`:
- Ensure username `postgres` with password `KA52Y` is correct
- Verify PostgreSQL is running on localhost:5432

---

## 🔨 BUILDING & RUNNING THE PROJECT

### Option 1: Using Maven Wrapper (Recommended for Windows)

#### **Build the Project**
```powershell
cd d:\codes\backend
.\mvnw.cmd clean package
```

#### **Run the Application**
```powershell
.\mvnw.cmd spring-boot:run
```

### Option 2: Using Standalone Maven

#### **Build the Project**
```powershell
cd d:\codes\backend
mvn clean package
```

#### **Run the Application**
```powershell
mvn spring-boot:run
```

### Option 3: Run from JAR File

#### **Build Fat JAR**
```powershell
mvn clean package -DskipTests
```

#### **Run JAR**
```powershell
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

### Option 4: Run Tests

#### **Run All Tests**
```powershell
mvn test
```

#### **Run Specific Test**
```powershell
mvn test -Dtest=ClassName
```

#### **Run Tests with Coverage**
```powershell
mvn test jacoco:report
```

---

## 💻 DEVELOPMENT WORKFLOW

### Local Development Setup:

#### **1. Start PostgreSQL Server**
```powershell
# Windows
pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start

# Or use PostgreSQL GUI installer's service
```

#### **2. Start Backend API**
```powershell
cd d:\codes\backend
.\mvnw.cmd spring-boot:run
```
Backend runs on: `http://localhost:8080`

#### **3. Open Frontend Application**
```powershell
# Option 1: Direct file open
cd d:\codes\INTERNSHIP
# Open landing.html in browser (or any page)

# Option 2: Use Live Server (VS Code Extension)
# Install "Live Server" extension and right-click HTML file > "Open with Live Server"
```

### Testing the Application:

#### **1. Verify Backend Health**
```powershell
# Open browser or use curl
curl http://localhost:8080/actuator/health
```

#### **2. Test Frontend Connection**
- Open browser: `http://localhost:5500` (if using Live Server)
- Or open HTML files directly: `file:///d:/codes/INTERNSHIP/landing.html`
- Check browser console (F12) for API call logs

#### **3. Monitor API Calls**
- Browser DevTools (F12) → Network tab
- See all API requests and responses
- Check PostgreSQL logs for query details

### Common Development Commands:

```powershell
# Clean build artifacts
mvn clean

# Compile only
mvn compile

# Build without tests
mvn package -DskipTests

# Check dependencies
mvn dependency:tree

# Update dependencies
mvn versions:display-dependency-updates

# Format code
mvn spotless:apply
```

---

## 🏗️ SYSTEM ARCHITECTURE

### Architecture Overview:

```
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (Browser)                   │
├─────────────────────────────────────────────────────────────┤
│  INTERNSHIP/ (HTML, CSS, JavaScript)                        │
│  ├── landing.html          (Landing & Login)                │
│  ├── admin-dashboard.html  (Admin Management)               │
│  ├── mentor-dashboard.html (Mentor Panel)                   │
│  ├── courses01.html        (Course Catalog)                 │
│  ├── quiz.html             (Assessments)                    │
│  └── certificate.html      (Certificate Display)            │
└─────────────────────────────────────┬───────────────────────┘
                                      │
                        REST API Calls (15+ endpoints)
                        JSON Request/Response
                                      │
┌─────────────────────────────────────▼───────────────────────┐
│                   BACKEND API LAYER (Spring Boot)           │
├─────────────────────────────────────────────────────────────┤
│  Port: 8080 | Java 25 | Spring Boot 3.5.7                  │
│  ├── Controllers      (HTTP Request Handling)               │
│  ├── Services         (Business Logic)                      │
│  ├── Repositories     (Database Access)                     │
│  ├── Entities         (Data Models)                         │
│  └── Configuration    (Spring Setup)                        │
└─────────────────────────────────────┬───────────────────────┘
                                      │
                        Hibernate JPA ORM
                        JDBC Driver
                                      │
┌─────────────────────────────────────▼───────────────────────┐
│                    DATABASE LAYER (PostgreSQL)              │
├─────────────────────────────────────────────────────────────┤
│  Host: localhost | Port: 5432 | Database: lmsdb            │
│  Tables for:                                                │
│  ├── Users (Admins, Mentors, Students)                     │
│  ├── Courses                                                │
│  ├── Enrollments                                            │
│  ├── Quizzes & Questions                                   │
│  ├── Results & Scores                                      │
│  └── Certificates                                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  STORAGE LAYER (File System)                │
├─────────────────────────────────────────────────────────────┤
│  backend/uploads/                                           │
│  ├── images/    (Course images, profiles)                  │
│  ├── videos/    (Course video content)                     │
│  └── notes/     (Student study materials)                  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ FEATURES & MODULES

### 1. **Authentication Module**
- User registration and sign-up
- Password login
- Forgot password recovery
- Role-based access (Admin, Mentor, Student)

### 2. **Course Management**
- Create, read, update, delete courses
- Course approval workflow
- Course status tracking (pending, approved)
- Course listing and search

### 3. **Student Enrollment**
- Browse available courses
- Enroll in courses
- Track progress
- Access enrolled courses

### 4. **Assessment System**
- Quiz creation and management
- Multiple choice questions
- Quiz submission and scoring
- Final assessments for courses

### 5. **Certificate Generation**
- Automatic certificate creation upon completion
- Certificate download
- Certificate verification

### 6. **Content Management**
- Course materials (PDFs, documents)
- Video lectures
- Study notes
- Resource attachments

### 7. **Admin Dashboard**
- User management (CRUD operations)
- Course approval system
- System monitoring
- User activity tracking

### 8. **Mentor Dashboard**
- Course creation and management
- Student progress tracking
- Grade management
- Assessment administration

### 9. **File Upload & Storage**
- Upload limit: 500MB per file
- Support for images, videos, documents
- Organized storage structure
- Secure file handling

---

## ⚙️ CONFIGURATION DETAILS

### Server Configuration:
```properties
# Server Port
server.port=8080

# Application Name
spring.application.name=backend
```

### JPA/Hibernate Configuration:
```properties
# DDL (Data Definition Language) Auto Update
spring.jpa.hibernate.ddl-auto=update
# Options: validate, update, create, create-drop

# SQL Logging
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

# Dialect
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

### Multipart Upload Configuration:
```properties
# File Upload Enablement
spring.servlet.multipart.enabled=true

# File Size Limits
spring.servlet.multipart.max-file-size=500MB
spring.servlet.multipart.max-request-size=500MB

# Temp Directory
spring.servlet.multipart.location=/tmp
```

### Database Connection Pool:
```properties
# Connection Pool Configuration
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=20000
```

---

## 🔒 SECURITY CONSIDERATIONS

### Current Security Implementation:
1. **Database Credentials**: Stored in `application.properties`
   - Username: postgres
   - Password: KA52Y (⚠️ Should be environment variable in production)

2. **Role-Based Access Control (RBAC)**:
   - Admin role: Full system access
   - Mentor role: Course creation and management
   - Student role: Limited access to enrolled content

### Security Best Practices (Not Yet Implemented):

#### **For Production Deployment:**
```properties
# Use Environment Variables instead of hardcoding
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}

# Enable HTTPS
server.ssl.key-store=classpath:keystore.jks
server.ssl.key-store-password=${SSL_PASSWORD}

# CORS Configuration (if API is on different domain)
spring.web.cors.allowed-origins=https://yourdomain.com

# Session Management
server.servlet.session.timeout=30m

# Security Headers
spring.web.security.require-https=true
```

#### **Authentication Enhancement:**
- Implement JWT (JSON Web Tokens)
- Add password encryption (BCrypt)
- Enable CORS for cross-origin requests
- Implement rate limiting

#### **Data Protection:**
- Encrypt sensitive data at rest
- Use SSL/TLS for data in transit
- Implement audit logging
- Add data validation and sanitization

---

## 🔧 TROUBLESHOOTING

### Common Issues and Solutions:

#### **Issue 1: Database Connection Failed**
```
Error: FATAL: Ident authentication failed for user "postgres"
```
**Solution:**
1. Verify PostgreSQL is running
2. Check credentials in application.properties
3. Ensure port 5432 is accessible
```powershell
# Test connection
psql -U postgres -d lmsdb -h localhost
```

#### **Issue 2: Port 8080 Already in Use**
```
Error: Address already in use: 8080
```
**Solution:**
```powershell
# Find process using port 8080
netstat -ano | findstr :8080

# Kill process (replace PID with actual ID)
taskkill /PID <PID> /F

# Or change port in application.properties
server.port=8081
```

#### **Issue 3: Maven Build Fails**
```
Error: Failed to execute goal
```
**Solution:**
```powershell
# Clean cache and rebuild
mvn clean install -U

# Check Java version
java -version

# Verify Maven installation
mvn -version
```

#### **Issue 4: Frontend Cannot Connect to API**
```
Error: CORS error or connection refused
```
**Solution:**
1. Verify backend is running: `http://localhost:8080`
2. Check browser console (F12) for specific error
3. Verify API endpoint URLs in JavaScript files
4. Check firewall settings

#### **Issue 5: File Upload Fails**
```
Error: The field max-file-size exceeds its limit
```
**Solution:**
1. Verify file size is < 500MB
2. Check application.properties settings
3. Verify disk space available
4. Check temp directory permissions

#### **Issue 6: Slow Query Performance**
```
SQL queries taking too long
```
**Solution:**
```properties
# Add database connection pooling
spring.datasource.hikari.maximum-pool-size=20

# Add indexes to frequently queried columns
# Check PostgreSQL query logs
```

---

## 📚 PROJECT DEPENDENCIES

### Core Dependencies:
```xml
<!-- Spring Boot Web (REST API) -->
org.springframework.boot:spring-boot-starter-web:3.5.7

<!-- Spring Data JPA (ORM) -->
org.springframework.boot:spring-boot-starter-data-jpa:3.5.7

<!-- PostgreSQL Driver -->
org.postgresql:postgresql (managed by Spring)

<!-- Hibernate (JPA Provider) -->
org.hibernate:hibernate-core (managed by Spring)

<!-- Jackson (JSON) -->
com.fasterxml.jackson.core:jackson-databind (managed by Spring)

<!-- Lombok (Code Generation) -->
org.projectlombok:lombok:1.18.30

<!-- Spring Boot Test -->
org.springframework.boot:spring-boot-starter-test:3.5.7

<!-- Additional Utilities -->
org.springframework.boot:spring-boot-starter-validation
org.springframework.boot:spring-boot-starter-logging
```

### Dependency Tree:
```powershell
# View all dependencies
mvn dependency:tree

# Check for conflicts
mvn dependency:analyze

# Display updates
mvn versions:display-dependency-updates
```

---

## 📝 ADDITIONAL DOCUMENTATION

### Related Files in Workspace:
- **WORKSPACE_REPORT.md**: Comprehensive technical analysis
- **REST_API_USAGE_REPORT.md**: Detailed API endpoint documentation
- **API_QUICK_REFERENCE.md**: Quick API reference guide
- **backend/HELP.md**: Spring Boot-specific help

### External Resources:
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Guide](https://spring.io/projects/spring-data-jpa)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Maven Official Site](https://maven.apache.org/)
- [Java 25 Documentation](https://docs.oracle.com/en/java/javase/25/)

---

## 🤝 CONTRIBUTION & MAINTENANCE

### Version Control:
- **Current Version**: 0.0.1-SNAPSHOT
- **Java Version**: 25 (LTS)
- **Spring Boot Version**: 3.5.7
- **Database**: PostgreSQL 15+

### Development Standards:
- Follow Java naming conventions
- Use Lombok for boilerplate reduction
- Write unit tests for new features
- Document API endpoints in code
- Comment complex business logic

### Build & Deploy Process:
```powershell
# Development
mvn clean compile

# Testing
mvn test

# Build
mvn clean package

# Deploy
# Copy target/backend-0.0.1-SNAPSHOT.jar to server
# Run: java -jar backend-0.0.1-SNAPSHOT.jar
```

---

## 📞 QUICK START CHECKLIST

- [ ] Install Java 25 JDK
- [ ] Install PostgreSQL 15+
- [ ] Create `lmsdb` database
- [ ] Navigate to `backend/` directory
- [ ] Run: `mvnw.cmd spring-boot:run`
- [ ] Verify API at: `http://localhost:8080`
- [ ] Open frontend: `INTERNSHIP/landing.html`
- [ ] Test login at landing page
- [ ] Check browser console (F12) for errors
- [ ] Review API calls in Network tab

---

## 📅 Last Updated
**April 6, 2026**

---

**End of Documentation**

For more information or support, refer to the individual documentation files or official documentation of the technologies used.
