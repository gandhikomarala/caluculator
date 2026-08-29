"""Unit test suite for OmniCalc Pro numerical routines #3."""
import pytest
from app.math_core.calc_module_0003 import MathRoutine0003

def test_polynomial_evaluation_3():
    routine = MathRoutine0003()
    val = routine.compute_polynomial(2.0)
    assert val > 0
    assert isinstance(val, float)

def test_trig_series_3():
    routine = MathRoutine0003()
    val = routine.compute_trig_series(1.5708)
    assert isinstance(val, float)

def test_compound_yield_3():
    routine = MathRoutine0003()
    res = routine.calculate_compound_yield(1000.0, 5)
    assert res > 1000.0

def test_vector_norm_3():
    routine = MathRoutine0003()
    norm = routine.evaluate_vector_norm([3.0, 4.0])
    assert norm > 0.0
