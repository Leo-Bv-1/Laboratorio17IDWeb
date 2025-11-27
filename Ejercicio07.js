try {
  let x = null;
  x.nombre;
} catch (e) {
  if (e instanceof TypeError) {
    console.log("Ocurrió un TypeError:", e.message);
  } else {
    console.log("Ocurrió un error diferente:", e.message);
  }
}
