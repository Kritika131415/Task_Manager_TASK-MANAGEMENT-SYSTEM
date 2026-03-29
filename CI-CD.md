# CI/CD - Automated Build and Testing

Your project has automated build pipeline set up. Every time you push code to GitHub, it automatically builds and tests everything.

## What is CI/CD?

CI = Continuous Integration - automatically build and test code when you push
CD = Continuous Deployment - automatically deploy code (optional)

This project has CI set up. Each time you push to the main branch, GitHub Actions:
. Sets up Java and Node environments
. Builds the backend (Java/Maven)
. Builds the frontend (React/npm)
. Builds Docker images
. Reports if anything failed

## How It Works

Location: `.github/workflows/ci.yml`

When you do:

git commit -m "fix something"
git push


GitHub automatically runs the pipeline:

### Step 1: Backend Build
. Sets up Java 21
. Runs Maven to compile and test
. If any test fails, pipeline stops

### Step 2: Frontend Build
. Sets up Node 20
. Installs npm packages
. Runs `npm run build` to create production files
. If any error, pipeline stops

### Step 3: Docker Build
. Builds Docker image for backend
. Builds Docker image for frontend
. Tests that images can be built

### Complete
. If everything passes, you get a green checkmark on GitHub
. If something fails, you get a red X

## Checking Build Status

On GitHub:

. Go to your repository
. Click "Actions" tab
. You'll see list of all builds
. Click on a build to see details
. Each step shows pass/fail

## What Happens on Failure

If a build fails:
. You get notified on GitHub
. Check the Actions tab to see what failed
. Fix the code locally
. Commit and push again
. Pipeline runs automatically

## Files in the Pipeline

The workflow uses these files:
 `backend/pom.xml` - Maven dependencies and build config
 `frontend/package.json` - npm dependencies
 `Dockerfile` (backend and frontend) - Docker image configs
`.github/workflows/ci.yml` - The pipeline definition

## Current Pipeline Features

Builds on:
. Every push to main branch
. Every pull request to main

Tests:
. Backend: Maven compilation and unit tests
. Frontend: npm build
. Docker: Image building





## Requirements for Pipeline

For CI/CD to work:
. Java 21 installed (for building)
. Maven installed (for backend)
. Node 20 installed (for frontend)
. Docker installed (for image building)
. Git repository on GitHub

All of these are available on GitHub Actions servers, so you don't need anything special.

## What You Need to Do

. Push to GitHub
. That's it - everything else is automatic,everyhting will be shown.

The pipeline will:
. Check code compiles
. Check code builds
. Check Docker images can be created
. Report results






## Next Steps

The CI/CD is already working. Just:
. Push code to GitHub
. Check Actions tab to see pipeline run
. If it fails, fix and push again

You can customize the pipeline later to add more checks, tests, or deployment steps.