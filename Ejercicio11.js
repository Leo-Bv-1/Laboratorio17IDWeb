function dividirAsyc (a, b, callback) {
    console.log("Cargando...");
    setTimeout (() => {
        if (b === 0) {
            callback(new Error("No se puede dividir entre cero"), null);
        } else {
            callback(null, a/b);
        }
    }, 1500);
}
dividirAsyc(10, 2, (err, resultado) => {
    if (err) {
        console.error("Error:", err.message);
    } else {
        console.log("Resultado:", resultado);
    }
});
