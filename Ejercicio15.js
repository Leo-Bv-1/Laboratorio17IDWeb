function dividirAsyc (a, b) {
    console.log("Cargando...");
    return new Promise ((resolve, reject) => {
        setTimeout (() => {
            if (b === 0) {
                reject("No se puede dividir entre cero");
            } else {
                resolve( "Resultado: "+ a/b);
            }
        }, 1500);
    });
}
dividirAsyc(10, 2)
    .then(resultado => {console.log(resultado)})
    .catch(error=> console.error("Error: " + error));