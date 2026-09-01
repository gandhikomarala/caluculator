# MatrixCalc Pro — Linear Algebra & Numerical Analysis Engine

MatrixCalc Pro is a high-throughput linear algebra and numerical analysis suite. It provides vectorized matrix decomposition (LU, QR, Cholesky, SVD), iterative sparse linear solvers (Jacobi, Gauss-Seidel, GMRES), multidimensional Fast Fourier Transforms, adaptive Runge-Kutta ODE solvers, and polynomial root solvers.

---

## Dependencies

* **Runtime**: Python 3.10+
* **Framework**: FastAPI, Uvicorn, Pydantic v2
* **Quality & Test**: Pytest, Pytest-cov
* **Frontend**: HTML5 Canvas / ES6+, Zero-Dependency Web Client

---

## Installation

### 1. Set Up Python Virtual Environment
```bash
git clone git@github.com:gandhikomarala/caluculator.git
cd caluculator
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate
```

### 2. Install Dependencies
```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

---

## Build

Build containerized production image locally:
```bash
docker build -t matrixcalc-pro:latest .
```

---

## Run

### Microservice Execution
```bash
python -m uvicorn Backend.main:app --host 0.0.0.0 --port 8000 --reload
```

### Containerized Deployment
```bash
docker-compose up -d --build
```

### Static Web UI
```bash
python -m http.server 8000
```

---

## Usage

1. Access the web dashboard via `http://localhost:8000` or the live GitHub Pages link.
2. Select matrix operations (Decomposition, Inversion, Eigenvalue Spectrum, Fourier Transform).
3. Compute solutions in real-time with sub-millisecond precision.

---

## Testing

Execute the automated test suite with coverage report:
```bash
pytest tests/ -v
```
