// Paleta por temporada: 🌸 primavera · ☀️ verano · 🍂 otoño (terracota original) · ❄️ invierno.
// Se carga en <head> (js/temporada.js, sin defer) para aplicar la paleta antes del primer pintado.
// Sin elección guardada, la paleta rota sola según la estación del año (hemisferio norte, México).

export const TEMPORADAS = ['primavera', 'verano', 'otono', 'invierno'] as const;
export type Temporada = (typeof TEMPORADAS)[number];

const CLAVE = 'limonada-temporada';

/** theme-color de cada paleta (= su --color-crema) */
export const FONDO: Record<Temporada, string> = {
  primavera: '#F4EEEC',
  verano: '#F7F2E2',
  otono: '#EFEBE4',
  invierno: '#EEF1F4',
};

/** Estación según la fecha: 20 mar · 21 jun · 23 sep · 21 dic */
export function temporadaPorFecha(d: Date = new Date()): Temporada {
  const md = (d.getMonth() + 1) * 100 + d.getDate();
  if (md >= 320 && md < 621) return 'primavera';
  if (md >= 621 && md < 923) return 'verano';
  if (md >= 923 && md < 1221) return 'otono';
  return 'invierno';
}

function guardada(): Temporada | null {
  try {
    const v = localStorage.getItem(CLAVE);
    return (TEMPORADAS as readonly string[]).includes(v ?? '') ? (v as Temporada) : null;
  } catch { return null; }
}

export function aplicarTemporada(t: Temporada): void {
  document.documentElement.dataset.temporada = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', FONDO[t]);
  document.querySelectorAll<HTMLButtonElement>('[data-temporada-boton]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.temporadaBoton === t));
  });
}

function elegir(t: Temporada): void {
  try { localStorage.setItem(CLAVE, t); } catch { /* sin almacenamiento: solo esta visita */ }
  aplicarTemporada(t);
}

export function iniciarTemporada(): void {
  aplicarTemporada(guardada() ?? temporadaPorFecha());
  const conectar = () => {
    aplicarTemporada(document.documentElement.dataset.temporada as Temporada);
    document.addEventListener('click', (ev) => {
      const b = (ev.target as Element | null)?.closest<HTMLButtonElement>('[data-temporada-boton]');
      if (b) elegir(b.dataset.temporadaBoton as Temporada);
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', conectar, { once: true });
  else conectar();
}
