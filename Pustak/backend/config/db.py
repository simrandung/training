from pymongo import MongoClient

client = MongoClient("mongodb+srv://simran:dbSimran@cluster0.cm5ddjb.mongodb.net/")
db = client["simran"]
sample_collection = db["sample"]

sample_collection.insert_many([
    {"name": "Sample 1", "value": 10},
    {"name": "Sample 2", "value": 20},
    {"name": "Sample 3", "value": 30}
])
