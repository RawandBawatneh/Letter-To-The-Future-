from pydantic import BaseModel, Field, ConfigDict


class WishCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=40)
    letter: str = Field(min_length=1, max_length=500)


class WishResponse(BaseModel):
    id: int
    star_x: float
    star_y: float
    star_color: str
    created_at: str