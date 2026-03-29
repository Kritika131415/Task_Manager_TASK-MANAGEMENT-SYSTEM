# How to Use Docker

This is how I run the app with Docker.

## What are the Ports?

Frontend app: http://localhost:4173
Backend: http://localhost:8081
Database: localhost:3308 {I had to use these ports for docker }

## Start the App

Open PowerShell and type:

cd c:\Users\kriti\Downloads\task-management-system
docker-compose up -d


Wait like 20-30 seconds. Then go to http://localhost:4173 in your browser.

You should see login page.

## Login

Email: Kritika1@gmail.com
Password: Kritika123

Done. Now you can use the app. Create tasks, assign them, filter them, all that stuff.

## Stop the App

Type this when you want to stop:

docker-compose down


## Check if its Running


docker-compose ps


You should see 3 containers all saying "Up".

## See What's Wrong (if something breaks)


docker-compose logs backend


This shows you what the backend is doing. If there's an error it will show here.

## Restart Backend(This is for  just in case .)


docker-compose restart backend


Just in case it's stuck.

## If Everything is Broken


docker-compose down -v
docker-compose up -d --build

This removes everything and starts fresh.

## That's It

Ports:
. 4173 = where you open the app
. 8081 = where backend runs (you don't need to visit this)(sometimes it shows could not reach but still frontend with docker is perfectly running)
. 3308 = where database runs (you don't need to worry)

Commands you need:
. Start: docker-compose up -d
. Stop: docker-compose down
. Check: docker-compose ps
. See errors: docker-compose logs backend
. Restart: docker-compose restart backend

 Everything works completely.


Check the other files:
. README.md - Quick start
. PROJECT_OVERVIEW.md - How things work
. DOCKER_SETUP_COMPLETE.md - Full setup summary
