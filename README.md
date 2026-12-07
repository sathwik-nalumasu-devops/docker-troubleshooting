

\## Image Provenance



\- Application: Day 16 Node.js application

\- Image: sathwiknalumasu/day16-node-app:v2

\- Base image: node:22-alpine

\- Build command: docker build --pull -t day16-node-app:v2 .

\- Dockerfile uses a non-root application user (appuser).

\- Application source: server.js

\- Registry: Docker Hub

\- Image digest:

&#x20; sha256:71dd4b1bcc515bda43139d60d889d74c68dddefb4a6b8f34eeb9ae3364361148



The image was rebuilt using an updated Node.js Alpine base image,

scanned with Trivy, and published to Docker Hub.



Note: This documents the build details and image identity.

It is not a cryptographically signed provenance attestation.





\## Security Scanning



Tool: Trivy 0.77.0



| Metric | v1 | v2 |

|---|---:|---:|

| Alpine OS findings | 23 | 0 |

| Node.js package findings | 53 | 31 |



\- Severity filter: HIGH, CRITICAL

\- SBOM format: CycloneDX 1.7

\- SBOM components: 218

\- SBOM file: day16-node-app-v2-sbom.json



The v2 image reduced the detected findings significantly.

Remaining Node.js package findings require further review.



\## Base-image update strategy



Document these practices:

\- Use a maintained Node.js LTS base image.

\- Regularly pull updated base images using docker build --pull.

\- Scan every new image with Trivy.

\- Review HIGH and CRITICAL findings.

\- Regenerate the SBOM after rebuilding.

\- Test the application before publishing the new image.

\- Use image digests when you need to identify an exact image version.


## Day 21 - Docker Troubleshooting

### 1. Entrypoint failure

**Issue:** Container failed to start because the configured entrypoint file did not exist.

**Error:** `exec: "/app/missing-start.sh": stat ... no such file or directory`

**Investigation:**
- `docker ps -a`
- `docker inspect <container>`

**Fix:** Remove the invalid entrypoint override and run the image using its default entrypoint.

### 2. Port mapping failure

**Issue:** Application was listening on container port 3000, but Docker forwarded traffic to port 3001.

**Incorrect:** `-p 3002:3001`

**Correct:** `-p 3002:3000`

**Concept:** Docker port mapping follows HOST_PORT:CONTAINER_PORT.

### 3. Environment variable troubleshooting

**Issue:** Application configuration was hardcoded instead of reading environment variables.

**Fix:** Application reads configuration using Node.js `process.env`.

Variables tested:
- APP_MODE=production
- PORT=4000

**Verification:**
- `docker exec <container> printenv APP_MODE`
- `docker logs <container>`

The same image can run with different configurations without rebuilding.

### 4. Docker DNS

**Concept:** Containers connected to the same user-defined bridge network can resolve each other using container names or network aliases.

**Example:** An application container can use `mysql-db:3306` to reach a database container named `mysql-db`.

**Important:** The target service must be running and listening on the required port.

Note: This concept was revised during Day 21; a separate DNS failure-and-fix lab remains to be demonstrated.

### 5. Bind mount failure

**Issue:** Incorrect host directory was mounted into `/app/config`, so the expected configuration file was missing.

**Incorrect mount:** `wrong-config:/app/config`

**Correct mount:** `config:/app/config`

**Verification:**
- `docker inspect <container>`
- `docker exec <container> ls -la /app/config`
- `docker exec <container> cat /app/config/app.conf`

**Concept:** Bind mounts map a host filesystem path into a container.

### 6. Health-check failure

**Issue:** Initial health check failed because `curl` was not installed in the image.

**Error:** `/bin/sh: curl: not found`

A subsequent Node.js health-check command also failed because of shell quoting.

**Final lab check:** `node -e 'process.exit(0)'`

**Important limitation:** This confirmed Node.js could execute the health-check command, but did not verify HTTP application availability. A production health check should test the actual application endpoint.

**Verification:**
- `docker ps`
- `docker inspect <container> --format '{{json .State.Health}}'`

### Troubleshooting commands

| Command | Purpose |
|---|---|
| `docker ps -a` | Inspect container status |
| `docker logs <container>` | View application logs |
| `docker inspect <container>` | Inspect configuration and state |
| `docker exec <container> <command>` | Execute a command inside a container |
| `docker network inspect <network>` | Inspect network configuration |
| `docker stats` | Monitor container resource usage |





## CI/CD Validation

This project uses GitHub Actions to run automated tests on every push and pull request.
