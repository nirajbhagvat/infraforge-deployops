# InfraForge DeployOps

A hands-on DevOps project demonstrating containerization, CI/CD image publishing, deployment on Rocky Linux 9, container health checks, and version-controlled application releases.

[![Rocky Linux 9](https://img.shields.io/badge/Platform-Rocky%20Linux%209-10B981?logo=rockylinux&logoColor=white)](https://rockylinux.org/)
[![Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![GHCR](https://img.shields.io/badge/Registry-GitHub%20Container%20Registry-181717?logo=github&logoColor=white)](https://ghcr.io/)

## Overview

**InfraForge DeployOps** is a practical deployment project built around a small Node.js HTTP application. The source code is maintained in GitHub. A GitHub Actions workflow builds a Docker image and publishes it to GitHub Container Registry (GHCR) whenever code is pushed to the `main` branch. The workflow can also be started manually.

The published image can then be deployed to a Rocky Linux 9 server using Docker Compose. The production Compose configuration pins the image to a specific commit-SHA tag, while a separate Compose configuration supports local image builds from the Dockerfile.

The project demonstrates an end-to-end image delivery workflow. The GitHub Actions pipeline builds and publishes images; deployment on the server is performed separately using Docker Compose.

## Architecture

```mermaid
flowchart TD
    A[Developer] -->|Git push to main| B[GitHub Repository]
    B --> C[GitHub Actions]
    C -->|Build Docker image| D[Docker Image]
    D -->|Publish latest and commit-SHA tags| E[GitHub Container Registry]
    E -->|Pull selected image tag| F[Rocky Linux 9 Server]
    F --> G[Docker Compose]
    G --> H[Node.js Application Container]
    H --> I[Homepage /]
    H --> J[Health endpoint /health]
    G --> K[Docker health check]
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Rocky Linux 9 | Linux deployment environment |
| Node.js 22 | Application runtime |
| Docker | Application containerization |
| Docker Compose | Container lifecycle management |
| GitHub Actions | CI/CD image build and publishing |
| GitHub Container Registry (GHCR) | Container image storage |
| Git | Source control and version management |
| Linux CLI | Server administration and troubleshooting |

## Project Screenshots

### Application Homepage
![InfraForge DeployOps Homepage](docs/screenshots/homepage.png)
![InfraForge DeployOps Homepage-Scrolling](docs/screenshots/homepage-scroll.png)

### CI/CD Pipeline
![GitHub Actions CI/CD](docs/screenshots/github-actions.png)

### Deployment Architecture
![InfraForge DeployOps Architecture](docs/screenshots/architecture.png)

## Key Features

- **Docker containerization:** Packages the Node.js application into a Docker image.
- **GitHub Actions CI/CD:** Builds and publishes the image on pushes to `main`, with a manual workflow trigger also available.
- **GHCR integration:** Publishes container images to GitHub Container Registry using the workflow's `GITHUB_TOKEN`.
- **Image version tags:** Publishes both a mutable `latest` tag and an immutable commit-SHA tag.
- **Production image pinning:** The production Compose file references a specific commit-SHA image tag rather than `latest`.
- **Container health check:** Checks the application's `/health` endpoint from inside the container.
- **Non-root execution:** The Dockerfile switches to the non-root `node` user before starting the application.
- **Separate Compose configurations:** Supports local builds and deployment from a published GHCR image.

## Application

The application is a lightweight Node.js HTTP server.

| Endpoint | Description |
|---|---|
| `/` | Serves the application homepage |
| `/health` | Returns a JSON health response |
| Other paths | Return HTTP 404 |

Default port: `3000`

Example health response:

```json
{
  "status": "healthy",
  "application": "InfraForge DeployOps"
}
```

## CI/CD Workflow

Workflow file: `.github/workflows/publish.yml`

The workflow:

1. Runs on pushes to the `main` branch or when manually triggered using `workflow_dispatch`.
2. Checks out the repository.
3. Sets up Docker Buildx.
4. Logs in to GHCR using the GitHub Actions-provided `GITHUB_TOKEN`.
5. Builds the Docker image using the repository's Dockerfile.
6. Pushes two tags to GHCR:
   - `latest`
   - The full Git commit SHA (`github.sha`)

Image repository:

```text
ghcr.io/nirajbhagvat/infraforge-deployops
```

**Deployment is a separate operation:** this workflow builds and publishes the image. It does not automatically deploy the image to the Rocky Linux server.

## Project Structure

```text
infraforge-deployops/
├── .github/
│   └── workflows/
│       └── publish.yml
├── app/
│   ├── package.json
│   └── server.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── compose.yaml
├── compose.build.yaml
└── README.md
```

## Run Locally

### Prerequisites

- Docker Engine
- Docker Compose plugin
- Git

### Clone the repository

```bash
git clone https://github.com/nirajbhagvat/infraforge-deployops.git
cd infraforge-deployops
```

### Build and start from source

The local-build Compose file builds the image from the repository's Dockerfile.

```bash
docker compose -f compose.build.yaml up -d --build
```

Check the container:

```bash
docker compose -f compose.build.yaml ps
```

Test the application:

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
```

View logs:

```bash
docker compose -f compose.build.yaml logs -f
```

Stop and remove the local container:

```bash
docker compose -f compose.build.yaml down
```

**Note:** The local-build and production Compose configurations use the same container name and host port. Do not run both configurations at the same time.

## Deploy on Rocky Linux 9 Using GHCR

The production `compose.yaml` references a specific image tag in GHCR.

Pull the configured image and start the service:

```bash
docker compose pull
docker compose up -d
```

Verify the deployment:

```bash
docker compose ps
curl http://localhost:3000/health
```

View application logs:

```bash
docker compose logs -f
```

Stop the service:

```bash
docker compose down
```

If the GHCR package is private, authenticate to GHCR before pulling the image.

## Version Management and Manual Rollback

The workflow publishes an image tagged with the full commit SHA for each successful workflow run. The production Compose file uses an explicit SHA tag so the deployed version can be identified and controlled.

To roll back to a previously published, known-good image:

1. Identify the required commit-SHA image tag in GHCR.
2. Edit the `image:` value under the `infraforge-app` service in `compose.yaml` to use that tag.
3. Pull the selected image and recreate the service.

```bash
docker compose pull
docker compose up -d
docker compose ps
curl http://localhost:3000/health
```

This is a **manual, image-version-based rollback procedure**. The GitHub Actions workflow does not perform automatic deployment or rollback.

## Docker Health Check

The production Compose configuration runs a health check against:

```text
http://127.0.0.1:3000/health
```

It uses Node.js `fetch()` to check whether the endpoint responds successfully. Docker runs the check every 30 seconds, with a 5-second timeout, three retries, and a 10-second start period.

Inspect container health with:

```bash
docker compose ps
docker inspect --format='{{.State.Health.Status}}' infraforge-deployops
```

## What This Project Demonstrates

- Building a container image for a Node.js application.
- Writing and maintaining Docker and Docker Compose configurations.
- Creating a GitHub Actions workflow for CI/CD image publishing.
- Publishing versioned images to GitHub Container Registry.
- Deploying a pinned image on a Rocky Linux 9 server.
- Configuring and inspecting Docker health checks.
- Running an application container as a non-root user.
- Using commit-SHA image tags to support controlled releases and manual rollback.
- Troubleshooting application and container operations using Linux CLI tools.

## Project Information

- **Project:** InfraForge DeployOps
- **Organization:** InfraForge
- **Environment:** Rocky Linux 9
- **Source repository:** https://github.com/nirajbhagvat/infraforge-deployops
- **Container image:** `ghcr.io/nirajbhagvat/infraforge-deployops`

---

Built as a hands-on DevOps engineering project by **InfraForge**.
