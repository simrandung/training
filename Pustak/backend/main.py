from fastapi import FastAPI
from routes.books import router as books_router
from database import sample_collection

app = FastAPI()

app.include_router(books_router,prefix="/api",tags=["Books"])

@app.get("/sample")
def get_Sample_data():
    sample_data = list(sample_collection.find({}))
    print(sample_data)

