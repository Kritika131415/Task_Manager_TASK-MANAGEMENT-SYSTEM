# Task Management System

Task management app where you can create, assign, and track tasks. Built with React, Spring Boot, MySQL, and Docker.

## Quick Start with Docker


cd c:\Users\kriti\Downloads\task-management-system
docker-compose up -d


Then open http://localhost:4173

Login: Kritika1@gmail.com / Kritika123

## Ports

With Docker:
. Frontend: http://localhost:4173
. Backend: http://localhost:8081/api
. Database: localhost:3308

Local (without Docker):
. Frontend: http://localhost:5173
. Backend: http://localhost:8080/api
. Database: localhost:3306

## Features

. Create and assign tasks
. Change task status (To Do, In Progress, Done)
. Filter tasks by status or assigned person
. User authentication with JWT
. Admin panel to manage users
. Responsive design

## Tech Stack

. Frontend: React 19, Vite, Tailwind CSS
. Backend: Spring Boot 4.0, Java 21
. Database: MySQL 8
. Deployment: Docker, Docker Compose
. CI/CD: GitHub Actions (auto builds on push)

## Basic Commands

docker-compose ps              # Check status
docker-compose logs -f backend # View logs
docker-compose down            # Stop
docker-compose restart backend # Restart backend


See DOCKER_GUIDE.md for more commands.

## Project Structure

. backend/ - Java API code
. frontend/ - React app
. .github/workflows/ - CI/CD automation
. docker-compose.yml - Docker setup
. PROJECT_OVERVIEW.md - Full documentation


. Start the backend
 mvn spring-boot:run

Backend will be at http://localhost:8080 (without docker)springboot.

MySQL setup (if not using Docker):
. Create the database
CREATE DATABASE taskdatabase;

Frontend setup:
. Go to the frontend folder
cd frontend

. Install npm packages
npm install

. Start the development server
npm run dev

Frontend is  at http://localhost:5173

. Build for production (optional)
 npm run build

. Try the production build (optional)
 npm run preview

Database:

The app uses two tables in MySQL:

Users table stores:
. id (unique number for each user)
. name (person's name)
. email (unique email address)
. password_hash (encrypted password, never plain text)
. role (either ADMIN or USER)
. created_at (when account was made)

Tasks table stores:
. id (unique number for each task)
. title (task name)
. description (what the task is about)
. status (To Do, In Progress, or Done)
. assigned_to (which user it's assigned to)
. created_by (who created the task)
. created_at (when it was created)
. updated_at (when it was last changed)

A user can create many tasks and be assigned many tasks. Each task has one creator and one assignee.

API Endpoints:

Here are all the endpoints you can call from the frontend. All endpoints except login and register need a JWT token in the header.

For authentication:

Login:
. POST /api/auth/login
. Send: email and password
. Get back: JWT token, user id, name, and role

Register:
. POST /api/auth/register
. Send: name, email, password
. Get back: JWT token and user info

For users:

Get all users:
. GET /api/users
. Only admin can use this
. Get back: list of all users

Get one user:
. GET /api/users/{id}
. Send user id
. Get back: that user's info

For tasks:

Get all tasks:
. GET /api/tasks
. Can add filters like ?status=TODO or ?assignedTo=1

Get one task:
. GET /api/tasks/{id}

Create task:
. POST /api/tasks
. Send: title, description, status, who to assign to

Update task:
. PUT /api/tasks/{id}
. Send: updated info for the task

Delete task:
. DELETE /api/tasks/{id}

For all requests (except login/register), add this header:
Authorization: Bearer [your JWT token]

Test accounts:

You can use these accounts to test the app:

Admin account:
. Email: Kritika1@gmail.com
. Password: Kritika123 
. Can see all users and all tasks

Regular user 1:
. Email: kk@gmail.com
. Password:k1234 (this is user thing ,you can login by user as well to work with the application .)
. Can create and manage tasks


Or register a new account on the register page.

Common problems and solutions:

Cannot connect to database:
. Make sure MySQL is running
. Check docker ps to see if the database container is running
. Check username and password in application.properties or .env file
. Try creating the database manually: CREATE DATABASE taskdatabase;


401 Unauthorized error:
. This means the token is missing or wrong
. Log in again to get a fresh token
. Check browser storage for the token (should be in local storage)
. Clear the token and log in again


Maven build fails:
. Java 21 is not installed
. Check with: java -version
. Clear Maven cache: mvn clean
. Try again: mvn clean package

Port already in use:(I was having this issue so for everything for locally and docker i have different ports .) and now everyhting works.
. Something else is using the port
. Change the port in the config files
. Or close the other program using that port

Can't see the website:
. Make sure docker-compose up finished successfully
. Check all containers are running: docker ps
. Look at logs: docker logs taskmanagement-frontend
. Try going to http://localhost:4173 instead

Things not yet included:



Future additions:

Things that could be added to the app:
. OAuth2 login (Google, Facebook)
. Real-time updates using WebSocket
. Comments on tasks
. File uploads
. Email when tasks are assigned
. Better search
. Task templates
. Multiple teams
. Activity history
. Mobile app with React Native(But these are future additions)

Getting help:

If something doesn't work:
. Check the Troubleshooting section above
. Look at the logs: docker logs taskmanagement-backend
. Read the code comments
. Check Docker networking: docker network inspect tasknet
. View database logs: docker logs taskdatabase//
. View frontend logs: docker logs taskmanagement-frontend

More information:

See these files for more details:
. SETUP_GUIDE.md - how to set up and run the project
. PROJECT_OVERVIEW.md - what the project is and how it works
.COMPLETION_SUMMARY.md - what has been completed

 Status is completely  ready with all all the requirements .
