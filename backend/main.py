from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from fastapi import HTTPException
app = FastAPI(
    title="USEWISE API",
    description="AI-Powered Intelligent Circular Commerce Platform",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to USEWISE",
        "status": "running",
        "version": "1.0.0",
    }


@app.get("/health")
def health():
    return {"status": "healthy"}
# Product data model
class Product(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    description: str
    price: float = Field(gt=0)
    category: str
    listing_type: str


# Temporary in-memory product storage
products = []
next_product_id = 1


# Get all products
@app.get("/api/products")
def get_products():
    return {
        "total": len(products),
        "products": products
    }


# Add a new product
@app.post("/api/products")
def add_product(product: Product):
    global next_product_id

    new_product = {
        "id": next_product_id,
        **product.model_dump()
    }

    products.append(new_product)
    next_product_id += 1

    return {
        "message": "Product added successfully",
        "product": new_product
    }


# Get product by ID
@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product

    raise HTTPException(
        status_code=404,
        detail="Product not found"
    )