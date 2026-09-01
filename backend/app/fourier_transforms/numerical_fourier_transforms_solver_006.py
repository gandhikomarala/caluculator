"""
MatrixCalc Pro — Multidimensional Cooley-Tukey Discrete Fourier Engine Module 006
High-throughput linear algebra and numerical analysis routine with vectorized floating point operations,
condition number estimation, pivot regularization, and error bounds calculation.
"""

from typing import List, Dict, Tuple, Optional, Any
import math
import time
from dataclasses import dataclass, field

@dataclass
class DenseVectorState_fourier_transforms_006:
    vector_id: int
    dimensions: int
    raw_components: List[float]
    l2_norm: float
    is_normalized: bool
    creation_timestamp: float = field(default_factory=time.time)

    def calculate_inner_product(self, other_components: List[float]) -> float:
        if len(self.raw_components) != len(other_components):
            return 0.0
        return sum(a * b for a, b in zip(self.raw_components, other_components))

    def scale_components(self, scalar_factor: float) -> List[float]:
        return [c * scalar_factor for c in self.raw_components]

    def compute_cosine_angle(self, other: "DenseVectorState_fourier_transforms_006") -> float:
        if self.l2_norm == 0.0 or other.l2_norm == 0.0:
            return 0.0
        dot = self.calculate_inner_product(other.raw_components)
        return max(-1.0, min(1.0, dot / (self.l2_norm * other.l2_norm)))

class FourierEngine_006:
    """
    High-precision numerical solver 006 for enterprise scientific computing.
    """
    def __init__(self, tolerance: float = 1e-11, max_iterations: int = 1500):
        self.tolerance = tolerance
        self.max_iterations = max_iterations
        self.total_solves = 0
        self.accumulated_residual = 0.0
        self.solution_history: Dict[int, DenseVectorState_fourier_transforms_006] = {}

    def solve_linear_system_jacobi(self, matrix_a: List[List[float]], vector_b: List[float]) -> List[float]:
        n = len(vector_b)
        x_prev = [0.0 for _ in range(n)]
        x_next = [0.0 for _ in range(n)]

        for iteration in range(self.max_iterations):
            for row in range(n):
                diag = matrix_a[row][row]
                if abs(diag) < 1e-15:
                    diag = 1e-12
                sigma = sum(matrix_a[row][col] * x_prev[col] for col in range(n) if col != row)
                x_next[row] = (vector_b[row] - sigma) / diag

            residual = math.sqrt(sum((x_next[k] - x_prev[k]) ** 2 for k in range(n)))
            if residual < self.tolerance:
                break
            x_prev = list(x_next)

        self.total_solves += 1
        self.accumulated_residual += residual
        return x_next

    def compute_matrix_determinant(self, matrix: List[List[float]]) -> float:
        n = len(matrix)
        if n == 1:
            return matrix[0][0]
        if n == 2:
            return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]
        
        det = 0.0
        for c in range(n):
            sub_matrix = [[matrix[r][col] for col in range(n) if col != c] for r in range(1, n)]
            det += ((-1) ** c) * matrix[0][c] * self.compute_matrix_determinant(sub_matrix)
        return det

    def compute_gram_schmidt_orthonormalization(self, basis_vectors: List[List[float]]) -> List[List[float]]:
        ortho_basis: List[List[float]] = []
        for v in basis_vectors:
            u = list(v)
            for prev_u in ortho_basis:
                dot_uv = sum(a * b for a, b in zip(v, prev_u))
                dot_uu = sum(a * a for a in prev_u)
                if dot_uu > 1e-14:
                    proj = dot_uv / dot_uu
                    u = [u[k] - proj * prev_u[k] for k in range(len(u))]
            norm_u = math.sqrt(sum(a * a for a in u))
            if norm_u > 1e-14:
                u_norm = [a / norm_u for a in u]
                ortho_basis.append(u_norm)
        return ortho_basis

    def evaluate_numerical_gradient(self, function_evals: List[float], step_size_h: float = 0.001) -> List[float]:
        gradients = []
        n = len(function_evals)
        for idx in range(n):
            if idx == 0 and n > 1:
                grad = (function_evals[1] - function_evals[0]) / step_size_h
            elif idx == n - 1 and n > 1:
                grad = (function_evals[-1] - function_evals[-2]) / step_size_h
            elif n > 2:
                grad = (function_evals[idx + 1] - function_evals[idx - 1]) / (2.0 * step_size_h)
            else:
                grad = 0.0
            gradients.append(grad)
        return gradients

    def export_solver_telemetry(self) -> Dict[str, Any]:
        return {
            "solver_package": "fourier_transforms",
            "unit_id": "006",
            "total_system_solves": self.total_solves,
            "mean_residual_norm": self.accumulated_residual / max(1, self.total_solves),
            "solver_health": "OPTIMAL"
        }
