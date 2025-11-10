

import fs from 'fs';
fs.unlink('log.txt', (err) => {
  if (err) { console.error("No se pudo eliminar (quizá no existe):", err); return; }
  console.log("Archivo eliminado (DELETE)");
});

