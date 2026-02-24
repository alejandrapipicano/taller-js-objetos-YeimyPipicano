let estudiante = {
    nombre: "Maria",
    edad: 20,
    notas: {
        matematicas: 4.1,
        ingles: 4.5
    }
};


let NuNota = {
    ...estudiante,
    notas: {
        ...estudiante.notas,
        matematicas: 4.9 ,
        ingles:4.2
        
    }
};
console.log("Objeto original:", estudiante);
console.log("Copia modificada:", NuNota)