# 🐳 QuizMaster Docker Deployment Guide

This guide will help you run the QuizMaster application using Docker containers.

## 📋 Prerequisites

- **Docker Desktop** installed and running
- **Docker Compose** (included with Docker Desktop)
- At least **4GB RAM** available for containers
- Ports **80**, **4200**, **8080**, and **3306** available

## 🚀 Quick Start

### Option 1: Production Deployment
```bash
# Start the full application stack
docker-start.bat

# Or manually:
docker-compose up --build -d
```

### Option 2: Development Environment
```bash
# Start with hot reload for development
docker-dev.bat

# Or manually:
docker-compose -f docker-compose.dev.yml up --build -d
```

## 📊 Service Architecture

| Service | Container | Port | Description |
|---------|-----------|------|-------------|
| **Frontend** | quizmaster-frontend | 80 | Angular app with Nginx |
| **Backend** | quizmaster-backend | 8080 | Spring Boot API |
| **Database** | quizmaster-db | 3306 | MySQL 8.0 |

## 🌐 Access URLs

### Production Mode
- **Application**: http://localhost
- **API**: http://localhost:8080
- **Database**: localhost:3306

### Development Mode  
- **Application**: http://localhost:4200
- **API**: http://localhost:8080
- **Database**: localhost:3306

## 🔑 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@gmail.com | admin |
| **User** | user@gmail.com | user |

## 📦 Docker Commands

### Start Services
```bash
# Production
docker-compose up -d

# Development
docker-compose -f docker-compose.dev.yml up -d

# With rebuild
docker-compose up --build -d
```

### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (deletes data)
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f backend
docker-compose logs -f database
```

### Check Status
```bash
# Service status
docker-compose ps

# Resource usage
docker stats
```

## 🔧 Configuration

### Environment Variables

#### Backend (Spring Boot)
- `SPRING_PROFILES_ACTIVE`: Application profile (docker/dev)
- `SPRING_DATASOURCE_URL`: Database connection URL
- `SPRING_DATASOURCE_USERNAME`: Database username
- `SPRING_DATASOURCE_PASSWORD`: Database password

#### Database (MySQL)
- `MYSQL_ROOT_PASSWORD`: Root password
- `MYSQL_DATABASE`: Database name
- `MYSQL_USER`: Application user
- `MYSQL_PASSWORD`: Application password

### Custom Configuration
Edit `docker-compose.yml` or `docker-compose.dev.yml` to modify:
- Port mappings
- Environment variables
- Volume mounts
- Resource limits

## 🗄️ Data Persistence

### Volumes
- **mysql_data**: Production database data
- **mysql_dev_data**: Development database data

### Backup Database
```bash
# Create backup
docker exec quizmaster-db mysqldump -u root -prootpassword quizdb > backup.sql

# Restore backup
docker exec -i quizmaster-db mysql -u root -prootpassword quizdb < backup.sql
```

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Check what's using the port
netstat -ano | findstr :80
netstat -ano | findstr :8080
netstat -ano | findstr :3306

# Kill the process or change ports in docker-compose.yml
```

#### Services Not Starting
```bash
# Check logs
docker-compose logs

# Check service health
docker-compose ps

# Restart specific service
docker-compose restart backend
```

#### Database Connection Issues
```bash
# Check database logs
docker-compose logs database

# Connect to database directly
docker exec -it quizmaster-db mysql -u root -prootpassword

# Reset database
docker-compose down -v
docker-compose up -d
```

#### Frontend Build Issues
```bash
# Rebuild frontend only
docker-compose build frontend
docker-compose up -d frontend

# Clear Docker cache
docker builder prune -f
```

### Health Checks
All services include health checks:
- **Frontend**: HTTP check on port 80
- **Backend**: Spring Boot Actuator health endpoint
- **Database**: MySQL ping command

### Resource Requirements
- **Minimum**: 2GB RAM, 2 CPU cores
- **Recommended**: 4GB RAM, 4 CPU cores
- **Disk Space**: ~2GB for images and data

## 🔄 Development Workflow

### Hot Reload Development
```bash
# Start development environment
docker-dev.bat

# Make changes to Angular code
# Changes are automatically reflected at http://localhost:4200

# Backend changes require rebuild
docker-compose -f docker-compose.dev.yml build backend
docker-compose -f docker-compose.dev.yml up -d backend
```

### Production Testing
```bash
# Build production images
docker-compose build

# Start production stack
docker-compose up -d

# Test at http://localhost
```

## 🧹 Cleanup

### Remove Everything
```bash
# Stop and remove containers, networks, volumes
docker-compose down -v

# Remove images
docker rmi $(docker images "quizappproject*" -q)

# Clean up Docker system
docker system prune -a -f
```

### Selective Cleanup
```bash
# Remove only containers
docker-compose down

# Remove unused images
docker image prune -f

# Remove unused volumes
docker volume prune -f
```

## 📈 Monitoring

### Container Stats
```bash
# Real-time stats
docker stats

# Specific container
docker stats quizmaster-frontend
```

### Application Logs
```bash
# Follow all logs
docker-compose logs -f

# Last 100 lines
docker-compose logs --tail=100

# Specific service logs
docker-compose logs -f backend
```

## 🚀 Production Deployment

For production deployment:

1. **Update environment variables** in `docker-compose.yml`
2. **Use proper secrets management** (Docker secrets, environment files)
3. **Configure reverse proxy** (Nginx, Traefik) for SSL/TLS
4. **Set up monitoring** (Prometheus, Grafana)
5. **Configure backups** for database
6. **Use Docker Swarm or Kubernetes** for orchestration

## 📞 Support

If you encounter issues:
1. Check the logs: `docker-compose logs -f`
2. Verify all services are running: `docker-compose ps`
3. Check resource usage: `docker stats`
4. Restart services: `docker-compose restart`
5. Full reset: `docker-compose down -v && docker-compose up -d`