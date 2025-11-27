try {
    const textoInvalido = "{ clave: 'valor' }";
    JSON.parse(textoInvalido); 
} catch (e) {
    console.log("Nombre del error:", e.name);
    console.log("Mensaje del error:", e.message);
}
