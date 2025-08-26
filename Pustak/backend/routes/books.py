from fastapi import APIRouter
from models.book_model import Book
from services.books_service import *

router = APIRouter()

# add book
# @router.post("/books")
# async def add_book(book:Book):
#     return await add_book(book)

#fetch all books
@router.get("/books", response_model=list[Book])
async def get_books() :
  return await fetch_books("Sample Book")

#fetch book by id
@router.get("/books/{id}", response_model=Book)
async def get_book_by_id(id:int):
    return await get_book(id)

#add book
@router.post("/books", response_model=Book)
async def add_book_list(book: Book):
    return await add_book(book)

#update book
@router.put("/books/{id}", response_model=Book)
async def update_book_by_id(id:int, book:Book):
    return await update_book(id, book)

    
