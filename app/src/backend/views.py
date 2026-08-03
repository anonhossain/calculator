from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from calculator import add, subtract, multiply, divide

api = APIRouter()

# Define the exact JSON input structure
class CalculationInput(BaseModel):
    a: float
    b: float

@api.post("/calculator/add", summary="Add two numbers", tags=["Calculator Operations"])
async def add_numbers(payload: CalculationInput) -> float:
    """
    Takes JSON body {"a": number, "b": number} 
    and returns only the numeric result.
    """
    return add(payload.a, payload.b)