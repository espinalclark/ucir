export const SMOKE = {
  /** Resolución interna: 1/3 de la pantalla (más liviano y más suave) */
  scale: 3,
  /** Cuánto dura el rastro: más cerca de 1 = dura más */
  fade: 0.987,
  /** Franjas de ondulación del rastro */
  bands: 24,
  maxParticles: 900,
  /** Intensidad por nivel: suave → fuerte → máximo (el clic avanza) */
  levels: [1, 1.9, 3],
  /** Tono de las partículas (cian → azul) */
  hueMin: 195,
  hueRange: 35,
} as const;
