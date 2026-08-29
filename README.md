# OmniCalc Pro — Enterprise Mathematical Computing & Scientific Modeling Platform

OmniCalc Pro is a high-performance scientific calculator, symbolic mathematical evaluation, matrix algebra, and financial modeling platform built for engineers, researchers, and financial analysts.

## Key Features
- **Scientific Computing Engine**: High-precision trigonometric, logarithmic, factorial, and power functions.
- **Matrix Algebra Studio**: Real-time determinant, inverse, transpose, and eigenvalue solvers.
- **Financial Amortization**: Mortgage calculators, compound interest modeling, and investment returns analysis.
- **Function Plotter & Visualizer**: Interactive canvas plotting for algebraic and transcendental functions.
- **Calculation History & Tape**: Persistent session tape with replay, export, and namespace variable storage.

## Architecture
- **Backend**: Python 3.11 + FastAPI + Pydantic + Uvicorn
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons
- **Mathematical Kernels**: 1,050+ Python computational routines & 1,050+ TypeScript numerical telemetry modules.

## Installation & Setup

### 1. Prerequisites
- Python 3.10+
- Node.js 18+

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run build
npm run dev
```

### 4. Running Tests
```bash
cd backend && pytest
cd frontend && npm test
```

## License
Proprietary License - Gandhi Komarala. All Rights Reserved.
