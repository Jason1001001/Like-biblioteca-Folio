// CP-06: prueba de carga. Simula usuarios navegando al mismo tiempo y mide
// cuánto tarda el servidor en entregar cada página completa.
// Uso: node scripts/prueba-carga.mjs [direccion] [usuarios] [segundos]

const base = process.argv[2] ?? "http://localhost:3000";
const usuarios = Number(process.argv[3] ?? 60);
const segundos = Number(process.argv[4] ?? 20);

const rutas = [
  "/",
  "/academico",
  "/categorias",
  "/comunidad",
  "/comics",
  "/especiales",
  "/carrito",
  "/libro/papelucho",
];

const tiempos = [];
const errores = new Map();

async function pedir(ruta, medir = true) {
  const inicio = performance.now();
  let error = null;
  try {
    const respuesta = await fetch(base + ruta, { signal: AbortSignal.timeout(10_000) });
    await respuesta.text();
    if (respuesta.status !== 200) error = `HTTP ${respuesta.status}`;
  } catch (causa) {
    error = causa.name === "TimeoutError" ? "Sin respuesta en 10 s" : "Error de conexión";
  }
  if (!medir) return error;
  if (error) errores.set(error, (errores.get(error) ?? 0) + 1);
  else tiempos.push(performance.now() - inicio);
  return error;
}

async function simularUsuario(numero, fin) {
  for (let i = numero; performance.now() < fin; i++) {
    await pedir(rutas[i % rutas.length]);
  }
}

// Calentamiento: visita cada ruta una vez sin medirla.
for (const ruta of rutas) {
  const error = await pedir(ruta, false);
  if (error) {
    console.error(`No se pudo abrir ${base}${ruta}: ${error}. ¿Está corriendo el servidor?`);
    process.exit(1);
  }
}

console.log(`CP-06 · ${usuarios} usuarios simultáneos durante ${segundos} s en ${base}`);
const inicio = performance.now();
const fin = inicio + segundos * 1000;
await Promise.all(Array.from({ length: usuarios }, (_, numero) => simularUsuario(numero, fin)));
const duracion = (performance.now() - inicio) / 1000;

tiempos.sort((a, b) => a - b);
const percentil = (p) => tiempos[Math.max(0, Math.ceil(tiempos.length * p) - 1)] ?? NaN;
const fallidas = [...errores.values()].reduce((suma, n) => suma + n, 0);
const total = tiempos.length + fallidas;
const ms = (valor) => `${valor.toFixed(0)} ms`;

console.table({
  "Páginas pedidas": total,
  "Páginas por segundo": Math.round(total / duracion),
  Errores: `${fallidas} (${((fallidas / total) * 100).toFixed(2)} %)`,
  "Tiempo mediano (p50)": ms(percentil(0.5)),
  "Tiempo p95": ms(percentil(0.95)),
  "Tiempo máximo": ms(percentil(1)),
});
for (const [tipo, cantidad] of errores) console.log(`${tipo}: ${cantidad}`);

const cumple = fallidas === 0 && percentil(0.95) < 3000;
console.log(cumple ? "Meta cumplida: p95 < 3.000 ms y 0 errores" : "Meta NO cumplida");
process.exitCode = cumple ? 0 : 1;
