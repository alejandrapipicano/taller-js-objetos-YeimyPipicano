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


console.log(mostrarCarro(carro));
