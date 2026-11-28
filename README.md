
# DevOps Capstone Project

## 1. Project Overview

This project demonstrates an end-to-end DevOps implementation
for a Node.js web application using automated CI/CD,
containerization, AWS cloud infrastructure, infrastructure
monitoring, and scheduled maintenance automation.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js and Express | Web application development |
| Git and GitHub | Source code management |
| Jenkins | CI/CD automation |
| Docker | Application containerization |
| Docker Hub | Container image registry |
| AWS EC2 | Cloud infrastructure |
| Ubuntu | Server operating system |
| Prometheus | Metrics collection |
| Node Exporter | Infrastructure monitoring |
| cAdvisor | Docker container monitoring |
| Grafana | Monitoring dashboards |
| Bash | Maintenance automation |
| Cron | Scheduled task execution |

## 3. Project Architecture

```mermaid
flowchart TD
    A[Developer - VS Code] --> B[GitHub Repository]
    B --> C[Jenkins - AWS EC2]
    C --> D[Application Testing]
    D --> E[Docker Image Build]
    E --> F[Docker Hub]
    C -->|SSH Deployment| G[App Server - AWS EC2]
    F -->|Docker Pull| G
    G --> H[Node.js Docker Container]
    G --> I[Node Exporter]
    G --> J[cAdvisor]
    C --> K[Jenkins Node Exporter]
    I --> L[Prometheus]
    J --> L
    K --> L
    L --> M[Grafana Dashboards]
    N[Cron Scheduler] --> O[Backup and Log Cleanup]
    O --> G
```

## 4. Infrastructure

Two AWS EC2 instances were configured in the Mumbai region.

| Server | Instance Type | Purpose |
|---|---|---|
| Jenkins-Server | t3.small | CI/CD, Prometheus and Grafana |
| App-Server | t3.micro | Docker application and monitoring exporters |

AWS security groups restrict access to the required services.
Administrative dashboards are accessed through SSH tunnels.

## 5. Repository Structure

```text
devops-capstone/
├── app.js
├── app.test.js
├── package.json
├── package-lock.json
├── Dockerfile
├── Jenkinsfile
├── .dockerignore
├── .gitignore
├── scripts/
│   ├── backup.sh
│   └── log_cleanup.sh
└── README.md
```

## 6. Run Application Locally

Prerequisites: Node.js, npm and Git.

```bash
git clone https://github.com/aishu1014/devops-capstone.git
cd devops-capstone
npm ci
npm test
npm start
```

Application URL:

http://localhost:3000

Health check:

http://localhost:3000/health

Expected health response:

```json
{"status":"UP"}
```

## 7. Docker Containerization

Build the Docker image:

```bash
docker build -t devops-capstone .
```

Run the container:

```bash
docker run -d --name devops-app -p 3000:3000 devops-capstone
```

Docker Hub repository:

https://hub.docker.com/r/thushara2123/devops-capstone

## 8. Jenkins CI/CD Pipeline

The Jenkins pipeline contains the following stages:

1. Checkout source code from GitHub.
2. Install dependencies and execute application tests.
3. Build the Docker image.
4. Push the Docker image to Docker Hub.
5. Deploy the application to App-Server through SSH.
6. Verify application deployment using the health endpoint.

Docker Hub and SSH credentials are securely managed using
Jenkins Credentials.

The pipeline was executed successfully and the deployed
application returned a successful health response.

## 9. Monitoring

Prometheus collects metrics from four monitoring targets.

| Job | Port | Purpose |
|---|---|---|
| prometheus | 9090 | Prometheus monitoring |
| jenkins-node | 9100 | Jenkins infrastructure |
| app-node | 9100 | Application infrastructure |
| cadvisor | 8080 | Docker container metrics |

All four monitoring targets were verified as UP.

### Grafana Dashboards

Infrastructure monitoring:

- CPU utilization
- Memory utilization
- Disk usage
- Network traffic
- System uptime

Docker container monitoring:

- Container CPU usage
- Container memory usage
- Network received
- Network transmitted

## 10. Bash Automation

The scripts directory contains two maintenance scripts.

### backup.sh

- Captures Docker container configuration.
- Captures application logs.
- Creates compressed backup archives.
- Records backup execution status.

### log_cleanup.sh

- Removes old automation log files.
- Preserves the cleanup log.
- Records successful cleanup execution.

### Cron Scheduling

The scripts are installed under
/home/ubuntu/devops-automation/scripts on App-Server.

```cron
0 2 * * * /bin/bash /home/ubuntu/devops-automation/scripts/backup.sh
0 3 * * * /bin/bash /home/ubuntu/devops-automation/scripts/log_cleanup.sh
```

Backup runs daily at 2 AM UTC.
Log cleanup runs daily at 3 AM UTC.

Both scripts were tested manually and through automatic
Cron execution.

## 11. Challenges and Solutions

### Jenkins Node Offline

Adjusted the temporary disk space monitoring threshold
and configured the Jenkins executor.

### Deployment Health Check Timeout

Updated the AWS security group to allow Jenkins-Server
to access the application port on App-Server.

### cAdvisor Compatibility Issue

Upgraded cAdvisor from v0.52.1 to v0.60.5 to resolve
Docker overlayfs compatibility issues.

### Prometheus Web Interface

Used the classic Prometheus web interface provided
by the installed Ubuntu package.

## 12. Project Results

- Successful application testing.
- Successful Jenkins CI/CD pipeline.
- Successful Docker image publication.
- Successful automated application deployment.
- Four healthy Prometheus monitoring targets.
- Working Grafana infrastructure and container dashboards.
- Successful automated backup and log cleanup.

## 13. Conclusion

This project demonstrates practical implementation of
DevOps principles through continuous integration,
continuous delivery, cloud infrastructure,
containerization, monitoring and maintenance automation.

## Author

Thushara Yadlapati

DevOps Capstone Project
