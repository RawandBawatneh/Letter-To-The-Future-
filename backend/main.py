
from contextlib import asynccontextmanager

from fastapi import FastAPI, status
from fastapi.middleware.cors import CORSMiddleware

from database import init_db
from schemas import WishCreate, WishResponse
from crud import create_wish, get_all_wishes


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="A Letter to the Future API",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {"message": "Backend is running!"}


@app.get("/api/welcome")
def welcome():
    return {
        "year": 2027,
        "title": "A Letter to the Future",
        "message": "Every ending is a new beginning."
    }


@app.post(
    "/api/wishes",
    response_model=WishResponse,
    status_code=status.HTTP_201_CREATED
)
def add_wish(wish: WishCreate):
    return create_wish(
        name=wish.name,
        letter=wish.letter
    )


@app.get(
    "/api/wishes",
    response_model=list[WishResponse]
)
def read_wishes():
    return get_all_wishes()
