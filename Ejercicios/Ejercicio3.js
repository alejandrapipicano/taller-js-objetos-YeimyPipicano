function saludar(nombre, edad) {
    nombre = nombre || "Alejandra";
    edad = edad || 18;

    const mensaje = `Hola ${nombre}, tienes ${edad} años.`;

    console.log(mensaje);
    return mensaje;
}

saludar("Alejandra", 18);
