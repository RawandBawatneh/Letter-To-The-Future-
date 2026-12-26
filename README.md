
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
│   ├── main.py
│   ├── database.py
│   ├── schemas.py
│   └── crud.py
│
├── frontend/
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
│   │   │   └── wishService.js
│   │   │
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Check backend status |
| GET | `/api/welcome` | Retrieve welcome information |
| POST | `/api/wishes` | Create and store a new wish |
| GET | `/api/wishes` | Retrieve saved star information |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Python 3.10+
- Node.js
- npm

### 1. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install fastapi uvicorn pydantic
```

Start the backend server:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

Swagger API Documentation:

http://127.0.0.1:8000/docs

### 2. Frontend Setup

Open a new terminal from the project root:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

http://localhost:5173

---

## 🔒 Data Privacy

The public wishes API returns star information without exposing users' names or personal letters.

The current version is a local prototype without authentication or encrypted letter storage.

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

---

<div align="center">

### ✨ Every wish deserves a place among the stars.

### Happy New Year 2027!

Made with creativity, Python, and React.

</div>
