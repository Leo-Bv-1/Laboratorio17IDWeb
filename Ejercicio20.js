async function procesarLista (numeros) {
    const respuesta = await new Promise ( resolve => {
        let procesados = 0;
        for (const num of numeros) {
            setTimeout(() => {
                console.log(`Procesando ${num}`);
                procesados++;
            if (procesados === numeros.length) {
                resolve("Proceso completado");
            }
            }, Math.floor(Math.random() * (1001)) + 500);
        }
    });
    console.log(respuesta);
}
const numeros = [3, 7, 10, 2];
procesarLista(numeros);