let persona = {
    nombre: "Yeimy",
    edad: 18,
    profesion: "Estudiante"
};

function mostrarPersona(persona1) {
    return `El nombre es ${persona1.nombre}
y su profesión es ${persona1.profesion}`;
   
}

console.log(mostrarPersona(persona));