let persona = {
    nombre: "Yeimy",
    profesion: "Estudiante"
};

function mostrarDatos({ nombre, profesion }) {
    console.log(`el nombre es ${nombre}
y su profecion es ${profesion}`);
}

mostrarDatos(persona); 
