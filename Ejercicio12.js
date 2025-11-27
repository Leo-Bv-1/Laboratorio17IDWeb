function procesarLista(numeros, callbackFinal) {
    let procesados = 0;
    numeros.forEach(num => {
        const tiempo = Math.floor(Math.random() * 1001) + 500;
        setTimeout(() => {
            console.log(`Procesando ${num}...`);
            procesados++;
            if (procesados === numeros.length) {
                callbackFinal("Proceso completado");
            }
        }, tiempo);
    });
}
procesarLista([3, 7, 10, 2], (mensaje) => {
    console.log(mensaje);
});