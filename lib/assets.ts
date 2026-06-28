// Videos auto-hosteados en /public/videos (mismo origen que la página).
// GitHub Pages quedó descartado como hosting de video: Fastly devuelve respuestas
// 206 sin header Content-Range, lo que rompe el seek de <video> en Chrome aunque
// fetch() funcione bien. Self-host evita el problema y reduce latencia.
const BASE_URL = "/videos";

export const ASSETS = {
  loader: {
    video: `${BASE_URL}/1/1-LOADING-VIDEO.mp4`,
    poster: `${BASE_URL}/1/0s.png`,
  },
  horse: {
    video: `${BASE_URL}/2/2-SCROLL-BANNER-HORSE.mp4`,
    poster: `${BASE_URL}/2/0s.png`,
  },
  car: {
    video: `${BASE_URL}/3/3-SCROLL-BANNER-CAR.mp4`,
    poster: `${BASE_URL}/3/0s.png`,
  },
  handCyber: {
    video: `${BASE_URL}/4/4-SCROLL-BACKGROUND-CARDS.mp4`,
    poster: `${BASE_URL}/4/0s.png`,
  },
  handAstra: {
    video: `${BASE_URL}/5/5-SCROLL-BACKGROUND-ASTRA.mp4`,
    poster: `${BASE_URL}/5/0s.png`,
  },
  ctaFinal: {
    video: `${BASE_URL}/6/6-BACKGROUND-VIDEO-FORMULARIO.mp4`,
  },
} as const;
