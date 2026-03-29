# Docker Setup - Complete

All 3 services are running and working.

## Ports

 Frontend: http://localhost:4173
 Backend: http://localhost:8081/api
 Database: localhost:3308

## Status

All containers are up and healthy. Backend can connect to database. Frontend can talk to backend.

## How to Use

Start:

docker-compose up -d


Stop:

docker-compose down


Check status:

docker-compose ps


View logs:

docker-compose logs -f backend


## What's Working

. User login/register
. Create, edit, delete tasks
. Assign tasks
. Filter and search
. Admin panel
. Database persistence
. Authentication with JWT
. All API endpoints

## Login

Email: Kritika1@gmail.com
Password: Kritika123

## Next Steps

See README.md for quick start guide.
See DOCKER_GUIDE.md for all commands.
See CI-CD.md for automated build information.
