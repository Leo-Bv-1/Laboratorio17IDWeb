function cargarUsuario (callback) {
    console.log("Cargando...");
    setTimeout(() => {
        callback();
    }, Math.floor(Math.random() * (1500 - 800 + 1)) + 800);
}
const usuario = {
    id: 1,
    nombre: "Juancito"
};
function mostrarUsuario(usuario) {
    console.log(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
}
cargarUsuario(() => mostrarUsuario(usuario));