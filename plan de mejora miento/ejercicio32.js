// ===== EJERCICIO 031: Crear Archivo (fs.writeFile) - Node.js =====
// Crear log.txt con fecha actual usando fs.writeFile (Node.js).

import fs from 'fs';
const fecha = new Date().toISOString();
const contenido = `Log creado: ${fecha}\n`;
fs.writeFile('log.txt', contenido, (err) => {
  if (err) { console.error("Error:", err); return; }
  console.log("Archivo creado (CREATE)");
});

