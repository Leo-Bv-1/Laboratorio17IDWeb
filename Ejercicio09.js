function cargarMensaje (callback) {
    console.log("Cargando...");
    setTimeout(() => {
        console.log("Tarea completada.");
        callback();
    }, 1000);
}
cargarMensaje ( () => console.log("Mensaje cargado"));