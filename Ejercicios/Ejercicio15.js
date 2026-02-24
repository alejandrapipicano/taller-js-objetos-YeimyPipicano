

let Usuario = {
    nombre: "Maria",
    edad: 25,
    profesion: "Abogada"
};

function mostrarusuario({ nombre, edad }) {
    console.log(`El nombre es ${nombre}`);
    console.log(`Su edad es ${edad}`);
}


mostrarusuario(Usuario);
