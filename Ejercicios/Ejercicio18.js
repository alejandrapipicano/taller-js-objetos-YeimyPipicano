
let persona = {
    nombre: "Paula",
    edad: 28,
    profesion: "ingeniera"
};


function copiarPersona(persona, nuevaEdad) {
    let copia = { ...persona, edad: nuevaEdad };
    return copia;
}


let personaModificada = copiarPersona(persona, 35);

console.log("Original:", persona);
console.log("Copia modificada:", personaModificada);
