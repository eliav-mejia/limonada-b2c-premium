import { expect, it } from 'vitest';
import { temporadaPorFecha } from '../src/temporada';

it('rota la paleta según la estación (hemisferio norte)', () => {
  expect(temporadaPorFecha(new Date(2026, 2, 19))).toBe('invierno');
  expect(temporadaPorFecha(new Date(2026, 2, 20))).toBe('primavera');
  expect(temporadaPorFecha(new Date(2026, 6, 15))).toBe('verano');
  expect(temporadaPorFecha(new Date(2026, 10, 8))).toBe('otono');
  expect(temporadaPorFecha(new Date(2026, 11, 21))).toBe('invierno');
  expect(temporadaPorFecha(new Date(2027, 0, 5))).toBe('invierno');
});
