# Project Overview

## Architecture

The system has 3 parts:
. Frontend (React) - The UI
. Backend (Spring Boot) - The API
. Database (MySQL) - Stores data

Flow: User opens browser → Logs in → Frontend calls backend → Backend calls database → Gets response back.

## Ports

Local Development:
. Frontend: http://localhost:5173
. Backend: http://localhost:8080/api
. Database: localhost:3306

With Docker:
. Frontend: http://localhost:4173
. Backend: http://localhost:8081/api
. Database: localhost:3308

## Features

Users:
. Register and login
. Passwords hashed with bcrypt
. 24-hour JWT tokens
. Admin and regular user roles

Tasks:
. Create tasks with title and description
. Assign to team members
. Change status (To Do, In Progress, Done)
. Edit and delete
. See created date and who created/assigned

Dashboard:
. List all tasks
. Filter by status or assignee
. Search by title
. Works on phone and desktop

### Dashboard
. See all tasks in a table
. Filter by status
. Filter by who it's assigned to
. Search by title
. Shows loading and error messages
. Works on mobile and desktop

## Technologies Used

**Frontend:** React 19, Vite, Tailwind CSS, Axios

**Backend:** Spring Boot 4.0.4, Java 21, JPA/Hibernate, JWT

**Database:** MySQL 8

**Deployment:** Docker, Docker Compose

**CI/CD:** GitHub Actions (auto builds and tests)

## File Structure

**backend folder**
 src/main/java - Java code
  . config/ - JWT and security
  . controller/ - API endpoints
  . service/ - Business logic
  . entity/ - Database models
  . dto/ - Data transfer objects
  . repository/ - Database access
  . exception/ - Error handling
  . pom.xml - Maven dependencies
  . Dockerfile - Container config

**frontend folder**
 src/
  . pages/ - Different pages (login, dashboard, etc)
  . components/ - Reusable pieces
  . context/ - Authentication state
  . services/ - API communication
  . App.jsx - Routing setup
  . main.jsx - Entry point
.ackage.json - NPM packages
. Dockerfile - Container config
. vite.config.js - Vite settings

**Root files**
.docker-compose.yml - Runs everything with Docker
. .github/workflows/ - GitHub Actions
. README.md - Quick start
. PROJECT_OVERVIEW.md - This file

## Security

. JWT tokens for authentication (last 24 hours)
. Passwords hashed with bcrypt
. Admin and user roles (different permissions)
. CORS configured for frontend-backend
. Protected API endpoints

## Database

**Users Table:**
. id, name, email, password_hash, role, created_at and everything

**Tasks Table:**
. id, title, description, status, assigned_to, created_by, created_at, updated_at

## API Endpoints

**Login & Register:**
. POST /api/auth/login
. POST /api/auth/register

**Users:**
. GET /api/users
. GET /api/users/{id}

**Tasks:**
. GET /api/tasks (with optional filters)
. GET /api/tasks/{id}
. POST /api/tasks
. PUT /api/tasks/{id}
. DELETE /api/tasks/{id}

**Filters:**
. /api/tasks?status=TODO
. /api/tasks?assignedTo=1

## What's Done

. User signup and login 
. JWT authentication 
. Create/edit/delete tasks 
. Filtering and searching 
. User management 
. Admin controls 
. Responsive design 
. Error handling 
. Docker setup 
. GitHub Actions CI/CD 

## Test Credentials

**Admin:**
. Email: Kritika1@gmail.com
. Password: Kritika123

**User:**
 Email: kk@gmail.com
Password: k1234

Or just register a new account.

## Status

Everything is done and working! .
