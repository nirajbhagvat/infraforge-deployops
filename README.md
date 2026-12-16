<<<<<<< HEAD
# InfraForge DeployOps

An automated application deployment demonstration built by InfraForge.

## Technology Stack

- Rocky Linux 9
- Node.js
- Docker
- Docker Compose
- GitHub Actions
- GitHub Container Registry (GHCR)

## Application

A lightweight Node.js HTTP application packaged in a Docker container.

### Endpoints

- `/` — Application homepage
- `/health` — Application health status

## Run Locally

```bash
docker compose up -d --build

Open:

http://localhost:3000

Health check:
curl http://localhost:3000/health


## Project Objective
Demonstrate containerization, automated image building, image publishing,
deployment, health verification, and rollback workflows.

### Environment
Initially tested in a private Rocky Linux 9 VMware lab.

=======
# infraforge-deployops
Automated application deployment using Docker, GitHub Actions and Rocky Linux
>>>>>>> 528de1ceec529338a641730504f41b8893807b17
