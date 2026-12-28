# ✨ A Letter to the Future — 2027

An interactive full-stack web application celebrating the New Year 2027.

Write a letter to your future self, turn your wish into a shining star, and explore a shared sky filled with dreams and hopes for the new year.

---

## 🎬 Project Demo

https://github.com/user-attachments/assets/94bd0a0f-f428-411f-99ac-47e11ce1af3a

---

## 🌟 Features

- Interactive transition from 2026 to 2027.
- Personalized letters to the future.
- Animated envelope-to-star transformation.
- Interactive sky displaying saved wishes.
- Unique stars with randomly generated positions and colors.
- Persistent data storage.
- Personalized New Year greetings.
- Animated fireworks and starry backgrounds.
- Responsive user interface.
- Frontend and backend data validation.
- Dockerized frontend and backend.
- Persistent database storage using Docker volumes.
- Easy application setup using Docker Compose.

---

## 🛠️ Technologies Used

### Frontend

- **React.js** — Component-based user interface.
- **JavaScript** — Application logic and interactivity.
- **HTML5 & CSS3** — Structure and styling.
- **Vite** — Development and build tool.
- **Motion (Framer Motion)** — Animations and scene transitions.
- **Lucide React** — User interface icons.
- **HTML Canvas** — Animated star background.

### Backend

- **Python** — Backend programming language.
- **FastAPI** — REST API development.
- **Pydantic** — Data models and validation.
- **Uvicorn** — ASGI web server.

### Database

- **SQLite** — Persistent data storage.
- **SQL** — Database operations.

### Communication

- **REST API**
- **HTTP**
- **JSON**
- **Fetch API**

### Containerization & DevOps

- **Docker** — Application containerization.
- **Docker Compose** — Multi-container application management.
- **Docker Images** — Packaged application environments.
- **Docker Volumes** — Persistent database storage.
- **Docker Networking** — Container network management.

---

## 🏗️ System Architecture

The application follows a three-layer architecture:

```mermaid
flowchart TD
    A["Presentation Layer<br/>React + JavaScript + CSS"]
    B["Application Layer<br/>Python + FastAPI"]
    C[("Data Layer<br/>SQLite")]

    A <-->|HTTP / JSON / REST API| B
    B <-->|SQL Queries| C
```

### 🐳 Docker Architecture

The application is containerized using Docker Compose, with separate containers for the frontend and backend.

A persistent Docker volume is used to store the SQLite database independently of the container lifecycle.

```mermaid
flowchart TD
    U["User Browser"]

    subgraph Docker["Docker Compose"]
        F["Frontend Container<br/>React + Vite + Node.js 24"]
        B["Backend Container<br/>FastAPI + Python 3.12"]
        V[("Docker Volume<br/>SQLite Database")]

        B <-->|Read / Write| V
    end

    U -->|Port 5173| F
    U <-->|REST API - Port 8000| B
```

### Docker Components

| Component | Description |
|-----------|-------------|
| Frontend Image | Contains Node.js, React, Vite, and frontend dependencies |
| Backend Image | Contains Python, FastAPI, and backend dependencies |
| Frontend Container | Runs the frontend application on port 5173 |
| Backend Container | Runs the REST API on port 8000 |
| Docker Volume | Preserves SQLite database records |
| Docker Network | Provides a shared network for the containers |
| Docker Compose | Manages application services, networking, and storage |

---

## 💫 How It Works

1. The user enters their name and writes a letter.
2. The frontend validates the input.
3. A POST request is sent to the FastAPI backend.
4. Pydantic validates the incoming data.
5. Python generates random star coordinates and a color.
6. The complete wish is stored in the SQLite database.
7. The backend returns the star information.
8. The letter visually transforms into a shining star.
9. The user explores the shared sky of wishes.
10. A personalized New Year greeting is displayed.

---

## 📂 Project Structure

```text
letter_to_the_future/
│
├── backend/
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── greetings.py
│   │   ├── letters.py
│   │   └── wishes.py
│   │
│   ├── services/
│   │   ├── __init__.py
│   │   ├── greeting_generator.py
│   │   └── star_generator.py
│   │
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── crud.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StarBackground.jsx
│   │   │   └── Fireworks.jsx
│   │   │
│   │   ├── scenes/
│   │   │   ├── IntroScene.jsx
│   │   │   ├── WelcomeScene.jsx
│   │   │   ├── LetterScene.jsx
│   │   │   ├── StarScene.jsx
│   │   │   ├── WishSky.jsx
│   │   │   └── GreetingScene.jsx
│   │   │
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── wishService.js
│   │   │
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Check backend status |
| GET | `/api/welcome` | Retrieve welcome information |
| POST | `/api/wishes` | Create and store a new wish |
| GET | `/api/wishes` | Retrieve saved wish information |

Interactive API documentation is available through Swagger UI:

http://localhost:8000/docs

---

## 🚀 Getting Started

The application supports two installation methods:

- **Option 1:** Run with Docker (Recommended).
- **Option 2:** Manual setup using Python and Node.js.

---
### 🐳 Run from Docker Hub

Pre-built Docker images are available on Docker Hub:

- [Backend Image](https://hub.docker.com/r/rawand336/letter-backend)
- [Frontend Image](https://hub.docker.com/r/rawand336/letter-frontend)

No local image build is required.

Pull the images:

```bash
docker compose -f docker-compose.hub.yml pull
```

Start the application:

```bash
docker compose -f docker-compose.hub.yml up -d
```

Access the application:

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Swagger UI: http://localhost:8000/docs

Stop the application:

```bash
docker compose -f docker-compose.hub.yml down
```

### 🐳 Option 1: Run with Docker (Recommended)

Docker provides an isolated and reproducible environment for running the entire application without manually installing Python, Node.js, or project dependencies.

#### Prerequisites

Make sure you have the following installed:

- Git
- Docker Desktop
- Docker Compose

#### Step 1: Clone the Repository

```bash
git clone https://github.com/RawandBawatneh/Letter-To-The-Future-
cd letter_to_the_future
```

#### Step 2: Start Docker Desktop

Make sure Docker Desktop is running before executing the Docker commands.

#### Step 3: Build and Start the Application

From the root directory of the project, run:

```bash
docker compose up -d --build
```

Docker Compose will automatically:

- Build the frontend Docker image.
- Build the backend Docker image.
- Install all required dependencies.
- Create and start both containers.
- Configure the application network.
- Map the required ports.
- Create a persistent volume for the SQLite database.

#### Step 4: Verify the Containers

```bash
docker compose ps
```

The following containers should be running:

| Container | Image | Port |
|-----------|-------|------|
| letter-frontend | letter-frontend:1.0 | 5173 |
| letter-backend | letter-backend:1.0 | 8000 |

#### Step 5: Access the Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| Swagger API Documentation | http://localhost:8000/docs |

Open the frontend URL in your browser to start using the application.

---

### 📦 Docker Images

The project uses two Docker images:

| Image | Base Image | Purpose |
|-------|------------|---------|
| letter-frontend:1.0 | node:24-alpine | Runs the React and Vite frontend |
| letter-backend:1.0 | python:3.12-slim | Runs the FastAPI backend |

Each image contains its required runtime environment, source code, dependencies, and startup configuration.

To view the available Docker images:

```bash
docker images
```

---

### 💾 Persistent Database Storage

The application uses a named Docker volume called `wishes_data` to store the SQLite database.

The database is stored inside the backend container at:

```text
/data/wishes.db
```

The database path is configured through the `DB_PATH` environment variable.

This ensures that saved wishes remain available even when containers are stopped, removed, or recreated, as long as the volume is preserved.

On the first run, Docker initializes a new database. Existing local database records are not automatically imported.

To view Docker volumes:

```bash
docker volume ls
```

> **Warning:** Running `docker compose down -v` removes the database volume and permanently deletes the data stored in it.

---

### ⚙️ Useful Docker Commands

| Command | Description |
|---------|-------------|
| `docker compose build` | Build application images |
| `docker compose up -d` | Start application containers |
| `docker compose up -d --build` | Rebuild and start the application |
| `docker compose ps` | View container status |
| `docker images` | List Docker images |
| `docker ps` | List running containers |
| `docker compose logs` | View application logs |
| `docker compose logs -f` | Follow application logs |
| `docker compose stop` | Stop application containers |
| `docker compose start` | Start stopped containers |
| `docker compose restart` | Restart application containers |
| `docker compose down` | Stop and remove containers |
| `docker volume ls` | List Docker volumes |

To stop the application:

```bash
docker compose stop
```

To start it again:

```bash
docker compose start
```

To stop and remove the containers while preserving the database volume:

```bash
docker compose down
```

---

### 💻 Option 2: Manual Setup

The application can also be run without Docker using separate frontend and backend development environments.

#### Prerequisites

Make sure you have the following installed:

- Git
- Python 3.12
- Node.js 24
- npm

#### Step 1: Clone the Repository

```bash
git clone https://github.com/RawandBawatneh/Letter-To-The-Future-
cd letter_to_the_future
```

#### Step 2: Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows (PowerShell):

```powershell
.\venv\Scripts\Activate.ps1
```

For Git Bash on Windows:

```bash
source venv/Scripts/activate
```

For Linux or macOS:

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the backend server:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

Swagger API Documentation:

http://127.0.0.1:8000/docs

The SQLite database is automatically initialized when the backend starts.

#### Step 3: Frontend Setup

Open a new terminal from the project root:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the application:

http://localhost:5173

Make sure both the frontend and backend servers are running.

---

## 🔄 Updating the Application

After making changes to the source code, rebuild and restart the Docker containers:

```bash
docker compose up -d --build
```

Docker rebuilds the required images and recreates the containers when necessary.

The existing SQLite database remains available as long as the persistent volume is preserved.

---

## 🔒 Data Privacy

The application stores users' names, letters, and generated star information in a local SQLite database.

API response models define the information returned to the frontend.

The current version is a local prototype without authentication or encrypted letter storage.

The application should not be used to store sensitive or confidential personal information.

Database files and environment files are excluded from version control through `.gitignore`.

---

## 📌 Development Environment

The current Docker configuration is designed for local development and demonstration purposes.

The frontend runs using the Vite development server, while the backend runs using Uvicorn.

For production deployment, additional configurations would be required, including:

- Optimized frontend production build.
- Production web server.
- HTTPS configuration.
- Authentication and authorization.
- Secure data storage.
- Production environment configuration.

---

## 🎯 Project Purpose

This project demonstrates practical skills in:

- Full-stack web development.
- REST API design and integration.
- Database management.
- Data modeling and validation.
- Component-based architecture.
- Creative programming and animations.
- Interactive UI/UX design.
- Separation of concerns.
- Docker containerization.
- Docker image creation and management.
- Multi-container application management.
- Docker Compose configuration.
- Persistent storage using Docker volumes.
- Container networking and port mapping.
- Reproducible development environments.
- Application deployment fundamentals.
- Git and GitHub version control.

---

<div align="center">

### ✨ Every wish deserves a place among the stars.

### Happy New Year 2027!

Made with creativity, Python, React, and Docker.

</div>
