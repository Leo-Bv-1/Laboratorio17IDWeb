function cargarMensaje () {
    return new Promise(resolve => {
        console.log("Cargando...");
        setTimeout(() => {
            resolve("Mensaje cargado");
            console.log("Tarea completada.");
        }, 1000);
    });
}
cargarMensaje()
    .then(resultado => console.log(resultado));