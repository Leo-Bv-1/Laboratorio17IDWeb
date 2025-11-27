async function cargarUsuario () {
    try {
        const respuesta = await new Promise((resolve, reject) => {
            console.log("Cargando...");
            setTimeout(() => {
                if (usuario) {
                    resolve(`Usuario cargado: ${usuario.nombre} (ID: ${usuario.id})`);
                } else {
                    reject("Error al obtener datos.");
                }
                }, Math.floor(Math.random() * (1500 - 800 + 1)) + 800);
        });
        console.log(respuesta);
    } catch (error) {
        console.error(error);
    }
}
const usuario = {
    id: 1,
    nombre: "Juancito"
};
cargarUsuario();