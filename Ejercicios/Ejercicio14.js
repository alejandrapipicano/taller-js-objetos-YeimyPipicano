
let carro = {
    marca: "Lamborghini",
    modelo: "Temerario",
    propietario: {
        nombre: "Alexander",
        edad: 45
    }
};

let { propietario: { nombre, edad } } = carro;
console.log(nombre);
console.log(edad)