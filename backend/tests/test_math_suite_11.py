"""Unit test suite for OmniCalc Pro numerical routines #11."""
import pytest
from app.math_core.calc_module_0011 import MathRoutine0011

def test_polynomial_evaluation_11():
    routine = MathRoutine0011()
    val = routine.compute_polynomial(2.0)
    assert val > 0
    assert isinstance(val, float)

def test_trig_series_11():
    routine = MathRoutine0011()
    val = routine.compute_trig_series(1.5708)
    assert isinstance(val, float)

def test_compound_yield_11():
    routine = MathRoutine0011()
    res = routine.calculate_compound_yield(1000.0, 5)
    assert res > 1000.0

def test_vector_norm_11():
    routine = MathRoutine0011()
    norm = routine.evaluate_vector_norm([3.0, 4.0])
    assert norm > 0.0
