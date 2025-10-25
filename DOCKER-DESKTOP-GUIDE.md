# 🐳 Docker Desktop Guide for QuizMaster

## 📋 Prerequisites
1. **Install Docker Desktop**: https://www.docker.com/products/docker-desktop/
2. **Start Docker Desktop** and wait for it to be ready
3. **Verify installation** by opening Command Prompt and running:
   ```bash
   docker --version
   docker-compose --version
   ```

## 🚀 Quick Start with Docker Desktop

### Method 1: Using Scripts (Easiest)
1. **Navigate to project folder**:
   ```bash
   cd "C:\Users\aayisha siddiqha\Downloads\quizAppProject"
   ```

2. **Double-click** `docker-start.bat` file
   - OR run in Command Prompt: `docker-start.bat`

3. **Wait for services to start** (about 2-3 minutes)

4. **Open your browser** and go to: http://localhost

### Method 2: Using Docker Desktop GUI
1. **Open Docker Desktop application**
2. **Click "Images" tab** in the left sidebar
3. **Click "Build" button** and select your project folder
4. **Or use the terminal in Docker Desktop**:
   ```bash
   docker-compose up --build -d
   ```

### Method 3: Manual Commands
1. **Open Command Prompt**
2. **Navigate to project**:
   ```bash
   cd "C:\Users\aayisha siddiqha\Downloads\quizAppProject"
   ```
3. **Build and start**:
   ```bash
   docker-compose up --build -d
   ```

## 📊 Monitoring in Docker Desktop

### View Running Containers
1. **Open Docker Desktop**
2. **Click "Containers" tab**
3. **You should see 3 containers**:
   - ✅ `quizmaster-frontend` (nginx:alpine)
   - ✅ `quizmaster-backend` (openjdk:21-jre-slim)
   - ✅ `quizmaster-db` (mysql:8.0)

### Check Container Status
- **Green dot** = Running
- **Red dot** = Stopped/Error
- **Yellow dot** = Starting

### View Logs
1. **Click on any container name**
2. **Click "Logs" tab** to see output
3. **Click "Stats" tab** to see resource usage

## 🌐 Access Your Application

### URLs
- **Main Application**: http://localhost
- **API Documentation**: http://localhost:8080
- **Database**: localhost:3306

### Login Credentials
- **Admin**: admin@gmail.com / admin
- **User**: user@gmail.com / user

## 🔧 Docker Desktop Controls

### Start/Stop Containers
1. **In Containers tab**, click the container name
2. **Use Start/Stop/Restart buttons**
3. **Or use the play/pause icons**

### View Container Details
1. **Click container name**
2. **See tabs for**:
   - **Logs**: Application output
   - **Inspect**: Container configuration
   - **Stats**: CPU, Memory, Network usage
   - **Files**: Browse container filesystem

### Rebuild Containers
1. **Stop all containers** (click stop button)
2. **Go to Images tab**
3. **Delete old images** (optional)
4. **Run** `docker-compose up --build -d` again

## 🛠️ Troubleshooting in Docker Desktop

### Container Won't Start
1. **Check logs** in Docker Desktop
2. **Look for error messages** in red text
3. **Common issues**:
   - Port already in use
   - Insufficient memory
   - Build errors

### Port Conflicts
1. **Check "Containers" tab** for port conflicts
2. **Stop conflicting containers**
3. **Or change ports** in docker-compose.yml

### Memory Issues
1. **Go to Settings** in Docker Desktop
2. **Increase memory allocation** (recommend 4GB+)
3. **Restart Docker Desktop**

### Reset Everything
1. **Stop all containers**
2. **Go to "Volumes" tab** and delete volumes
3. **Go to "Images" tab** and delete images
4. **Run** `docker-compose up --build -d` again

## 📱 Docker Desktop Features

### Container Actions
- **Start/Stop**: Control container lifecycle
- **Restart**: Restart a container
- **Delete**: Remove container
- **Open in Browser**: Quick access to web apps

### Image Management
- **Pull**: Download images from Docker Hub
- **Build**: Create images from Dockerfile
- **Delete**: Remove unused images
- **Scan**: Security vulnerability scanning

### Volume Management
- **View data**: Browse persistent data
- **Backup**: Export volume data
- **Clean up**: Remove unused volumes

## 🎯 Development Workflow

### For Development (Hot Reload)
1. **Run**: `docker-dev.bat`
2. **Access**: http://localhost:4200
3. **Edit files** in your IDE
4. **Changes auto-reload** in browser

### For Production Testing
1. **Run**: `docker-start.bat`
2. **Access**: http://localhost
3. **Test full production setup**

## 🧹 Cleanup

### Stop Everything
```bash
docker-stop.bat
```

### Remove All Data
1. **In Docker Desktop**:
   - Go to "Containers" → Delete all
   - Go to "Images" → Delete all
   - Go to "Volumes" → Delete all

2. **Or use command**:
   ```bash
   docker-compose down -v
   docker system prune -a -f
   ```

## 📞 Getting Help

### Check Status
- **Green containers** = Everything working
- **Red containers** = Check logs for errors
- **Yellow containers** = Still starting up

### Common Commands
```bash
# Check if Docker is running
docker ps

# View all containers
docker-compose ps

# View logs
docker-compose logs -f

# Stop everything
docker-compose down

# Start everything
docker-compose up -d
```

### Support Resources
- **Docker Desktop Documentation**: https://docs.docker.com/desktop/
- **Docker Compose Reference**: https://docs.docker.com/compose/
- **Troubleshooting Guide**: https://docs.docker.com/desktop/troubleshoot/