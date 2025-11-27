async function dividirAsyc (a, b) {
    console.log("Cargando...");
    try {
        const respuesta = await new Promise ((resolve, reject) => {
            setTimeout (() => {
                if (b === 0) {
                    reject("No se puede dividir entre cero");
                } else {
                    resolve( "Resultado: "+ a/b);
                }
            }, 1500);
        });
        console.log(respuesta)
    } catch (error){
        console.error("Error: " + error);
    }
}
dividirAsyc(10, 2);