

const verificarAcceso = edad => edad >= 18 ? "Permitido" : "Denegado";
console.log("17 ->", verificarAcceso(17));
console.log("35 ->", verificarAcceso(35));

