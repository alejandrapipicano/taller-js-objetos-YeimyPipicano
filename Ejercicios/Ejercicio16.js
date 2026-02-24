
let carro = {
    marca: "Toyota",
    modelo: "Corolla Cross",
    propietario: {
        nombre: "Jhon",
        edad: 25
    }
};

function mostrarPropietario({ propietario: { nombre, edad } }) {
     return `El nombre del propietario es ${nombre}
y su edad es ${edad}`;
}


console.log(mostrarPropietario(carro));
