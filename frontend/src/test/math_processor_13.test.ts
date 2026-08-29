import { describe, it, expect } from 'vitest';
import { NumericalProcessor0013 } from '../math_core/calc_telemetry_0013.ts';

describe('NumericalProcessor #13', () => {
  it('should initialize correctly', () => {
    const processor = new NumericalProcessor0013();
    const status = processor.getModuleStatus();
    expect(status.ready).toBe(true);
    expect(status.id).toBe(13);
  });

  it('should evaluate mathematical series', () => {
    const processor = new NumericalProcessor0013();
    const res = processor.evaluateSeries(10.0);
    expect(typeof res).toBe('number');
  });

  it('should format exponential notation', () => {
    const processor = new NumericalProcessor0013();
    const formatted = processor.formatScientificNotation(12345.678);
    expect(formatted).toContain('e+');
  });
});
