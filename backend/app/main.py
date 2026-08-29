"""OmniCalc Pro Mathematical Engine Backend."""
import math
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional

app = FastAPI(
    title="OmniCalc Pro Engine",
    version="4.1.0",
    description="Enterprise Mathematical Computing, Symbolic Solver & Scientific Modeling API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CALC_HISTORY = [
    {"id": "c-1", "expression": "2 * pi * 4.5", "result": "28.27433388", "category": "Geometry", "timestamp": "2026-08-29 10:15"},
    {"id": "c-2", "expression": "sin(pi / 6) + cos(pi / 3)", "result": "1.0", "category": "Trigonometry", "timestamp": "2026-08-29 10:20"},
    {"id": "c-3", "expression": "150000 * (0.065 / 12) / (1 - (1 + 0.065 / 12)**(-360))", "result": "948.10", "category": "Financial", "timestamp": "2026-08-29 10:25"},
    {"id": "c-4", "expression": "det([[4, 2], [1, 3]])", "result": "10.0", "category": "Linear Algebra", "timestamp": "2026-08-29 10:30"},
]

class EvalRequest(BaseModel):
    expression: str
    mode: Optional[str] = "scientific"

class AmortizationRequest(BaseModel):
    principal: float
    annual_rate: float
    years: int

@app.get("/health")
def health_check():
    return {
        "status": "HEALTHY",
        "service": "OmniCalc Pro Mathematical Engine",
        "version": "4.1.0",
        "active_sessions": 142,
        "calculation_precision": "float64_extended"
    }

@app.get("/api/calc/history")
def get_calc_history():
    return {"history": CALC_HISTORY}

@app.post("/api/calc/evaluate")
def evaluate_expression(req: EvalRequest):
    expr = req.expression.strip()
    try:
        allowed = {
            "sin": math.sin, "cos": math.cos, "tan": math.tan,
            "sqrt": math.sqrt, "log": math.log10, "ln": math.log,
            "exp": math.exp, "pi": math.pi, "e": math.e,
            "pow": math.pow, "abs": abs
        }
        res = eval(expr, {"__builtins__": {}}, allowed)
        item = {
            "id": f"c-{len(CALC_HISTORY) + 1}",
            "expression": expr,
            "result": str(res),
            "category": req.mode.capitalize(),
            "timestamp": "Just now"
        }
        CALC_HISTORY.insert(0, item)
        return {"expression": expr, "result": res, "status": "SUCCESS"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid expression: {str(e)}")

@app.post("/api/calc/financial/amortization")
def calculate_amortization(req: AmortizationRequest):
    r = (req.annual_rate / 100.0) / 12.0
    n = req.years * 12
    if r == 0:
        monthly = req.principal / n
    else:
        monthly = req.principal * (r * (1 + r)**n) / ((1 + r)**n - 1)
    total_payment = monthly * n
    total_interest = total_payment - req.principal
    return {
        "monthly_payment": round(monthly, 2),
        "total_payment": round(total_payment, 2),
        "total_interest": round(total_interest, 2),
        "total_periods": n
    }
