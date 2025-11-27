function cargarUsuario () {
    return new Promise((resolve, reject) => {
        console.log("Cargando...");
        setTimeout(() => {
            if (usuario) {
                resolve(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
            } else {
                reject("Usuario inexsistente");
            }
        }, Math.floor(Math.random() * (1500 - 800 + 1)) + 800);
    });
}
const usuario = {
    id: 1,
    nombre: "Juancito"
};
cargarUsuario()
    .then(resultado => console.log(resultado))
    .catch(err => console.log(err));