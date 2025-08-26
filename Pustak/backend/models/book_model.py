from pydantic import BaseModel, Field

class Book(BaseModel):
    id: int = Field(..., description="The unique identifier of the book")
    title: str
    author: str
    price: float
    cover_image: str = None