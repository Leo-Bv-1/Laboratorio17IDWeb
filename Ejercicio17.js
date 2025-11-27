async function cargarMensaje () {
    const respuesta = await new Promise(resolve => {
        console.log("Cargando...");
        setTimeout(() => {
            resolve("Mensaje cargado");
            console.log("Tarea completada.");
        }, 1000);
    });
    console.log(respuesta)
}
cargarMensaje();