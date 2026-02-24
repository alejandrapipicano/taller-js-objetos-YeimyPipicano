let carro = {
    marca: "Lamborghini",
    modelo: "Temerario",
    propietario: {
        nombre: "Ronal",
        edad: 25
    }
};


function mostrarCarro(carro1) {
    return `La marca del carro es ${carro1.marca}
y el propietario es ${carro1.propietario.nombre}`;
}

carro.propietario.edad = 30
console.log(mostrarCarro(carro));





let carroCopia = {
    marca: carro.marca,
    modelo: carro.modelo,
    propietario: {
        nombre: carro.propietario.nombre,
        edad: carro.propietario.edad
    }
};

console.log(carroCopia)
