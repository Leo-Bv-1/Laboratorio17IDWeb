try {
    console.log(variableNoDeclarada);
} catch (e) {
    console.log("Ocurrió un error:", e.message);
}
finally {
    console.log("siempre se ejecuta");
}