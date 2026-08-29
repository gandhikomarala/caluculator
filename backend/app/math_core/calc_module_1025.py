"""Mathematical and numerical calculation routine #1025.
Provides high-precision computational functions, linear transforms, and statistical aggregators.
"""
import math

class MathRoutine1025:
    def __init__(self, routine_id: int = 1025):
        self.routine_id = routine_id
        self.factor = 1.0 + (1025 % 100) * 0.005

    def compute_polynomial(self, x: float) -> float:
        """Evaluates degree-3 polynomial curve at point x."""
        return (x ** 3) * 0.05 * self.factor + (x ** 2) * 0.2 + x * 1.5 + 1025

    def compute_trig_series(self, theta: float) -> float:
        """Evaluates trigonometric series expansion for phase angle theta."""
        return math.sin(theta * self.factor) + 0.5 * math.cos(2 * theta * self.factor)

    def calculate_compound_yield(self, principal: float, periods: int) -> float:
        """Calculates compounding yield across discrete period steps."""
        rate = 0.04 + (self.routine_id % 20) * 0.002
        return principal * ((1.0 + rate / 12.0) ** (periods * 12))

    def evaluate_vector_norm(self, components: list[float]) -> float:
        """Computes Euclidean norm of input coordinate vector."""
        return math.sqrt(sum(c ** 2 for c in components)) * self.factor
