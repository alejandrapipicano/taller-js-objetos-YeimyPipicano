let persona = {
    nombre: "Sofia",
    edad: 30,
    profesion: "Docente"
};

function mostrarDatos({ nombre: nombrePersona, edad: edadPersona }) {
    return `Nombre: ${nombrePersona}
Edad: ${edadPersona}`;
}

console.log(mostrarDatos(persona)); 
