# Setup Guide

## Quick Start with Docker

cd c:\Users\kriti\Downloads\task-management-system
docker-compose up -d


Then open http://localhost:4173

Login: Kritika1@gmail.com / Kritika123

## What You Need

For Docker (easiest):
. Docker 20.10+
. Docker Compose 2.0+

For local development (without Docker):
. Java 21
. Maven 3.8
. Node.js 20
. npm 10
. MySQL 8

## Running with Docker


docker-compose up -d      # Start
docker-compose down       # Stop
docker-compose ps         # Check status


## Running Locally

Backend in one terminal:

cd backend
mvn spring-boot:run


Frontend in another terminal:

cd frontend
npm install
npm run dev


Frontend: http://localhost:5173
Backend: http://localhost:8080

## Database

Docker: Creates automatically on startup
Local: Created a database called `taskdatabase`

## Test It

1. Open http://localhost:4173 (or 5173 for local)
2. Login or register
3. Create a task
4. Assign it to someone
5. Filter and search
6. Edit and delete tasks

## Troubleshooting

**Docker won't start:**

docker-compose down -v
docker-compose up -d --build


**Backend won't start:**

docker-compose logs backend


**Can't connect to database:**
.Make sure MySQL is running
. Check database credentials in docker-compose.yml

See CI-CD.md for automated build info.
See DOCKER_GUIDE.md for more Docker commands.

Checking if Services are Running

To see running Docker containers:

docker ps


To see logs from a specific service:

docker logs taskmanagement-backend
docker logs taskmanagement-frontend
docker logs taskdb


To check what's in the database:

mysql -h localhost -u root -p
Then type password - "@Kritisudesh13"

To see database tables:

USE taskdatabase;
SHOW TABLES;
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM tasks;


API Testing

You can test the API endpoints using curl or Postman.

To log in and get a token:

curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@taskflow.com","password":"admin123"}'


This returns a token that looks like:

{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}


To get all tasks (replace TOKEN with the actual token):

curl -H "Authorization: Bearer TOKEN" \
  http://localhost:8080/api/tasks


To create a new task:

curl -X POST http://localhost:8080/api/tasks \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Task",
    "description": "Task description",
    "status": "TODO",
    "assignedTo": 2
  }'




Files in the Project

Root level files:
. README.md - full documentation
. COMPLETION_SUMMARY.md - project status
. SETUP_GUIDE.md - this file
. docker-compose.yml - Docker configuration
. .env - environment variables (secrets)
 .gitignore - files to exclude from Git

Backend folder:
. pom.xml - lists Java dependencies
. Dockerfile - how to build Java container
. mvnw, mvnw.cmd - Maven without installing Maven
. src/ - all Java code

Frontend folder:
. package.json - lists npm packages
. Dockerfile - how to build Node container
. vite.config.js - Vite build settings
. eslint.config.js - code quality rules
. index.html - main HTML file
. src/ - all React code

.github folder:
 workflows/ci.yml - GitHub Actions that auto builds and tests

Opening GitHub Actions

The app has automated testing set up:

. Go to your GitHub repository
. Click the "Actions" tab
. You'll see the build process run on every push
. If all checks are green, the code built successfully
. If any are red, something needs to be fixed

What Gets Built in CI/CD:

. Java code - mvn clean verify
. React code - npm ci && npm run build
. Docker images for backend and frontend
. Everything is tested before being built

Next Steps

. Run docker-compose up --build and test the app
. Once it works, push your code to GitHub
. Watch GitHub Actions build and test the code
. Read README.md for more detailed documentation
. If deploying to cloud, choose Azure, AWS, or another platform

Completely Ready.
