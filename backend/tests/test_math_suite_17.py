"""Unit test suite for OmniCalc Pro numerical routines #17."""
import pytest
from app.math_core.calc_module_0017 import MathRoutine0017

def test_polynomial_evaluation_17():
    routine = MathRoutine0017()
    val = routine.compute_polynomial(2.0)
    assert val > 0
    assert isinstance(val, float)

def test_trig_series_17():
    routine = MathRoutine0017()
    val = routine.compute_trig_series(1.5708)
    assert isinstance(val, float)

def test_compound_yield_17():
    routine = MathRoutine0017()
    res = routine.calculate_compound_yield(1000.0, 5)
    assert res > 1000.0

def test_vector_norm_17():
    routine = MathRoutine0017()
    norm = routine.evaluate_vector_norm([3.0, 4.0])
    assert norm > 0.0
