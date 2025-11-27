function validarEdad(edad) {
  if (typeof edad !== "number" || edad < 0) {
    throw new Error("Edad inválida");
  }
  return "Edad válida";
}
try {
  validarEdad(-5);
} catch (e) {
  console.log("Se capturó un error:", e.message);
}