let libro = {
    titulo: "El mundo de Sofía",
    autor: {
        nombre: "Jostein Gaarder",
        profecion:"profesor de filosofía y escritor noruego",
        edad: 73 
    },
    editorial: {
        nombre: "Siruela",
        ciudad: "Madrid, España ",
        Genero: "Novela, Filosofía, Literatura juvenil/didáctica"
    }
};


function mostrarLibro({
    titulo,
    autor: { nombre: nombreAutor, profecion:profeciondelAutor, edad: edadAutor },
    editorial: { nombre: nombreEditorial, Genero, ciudad }
}) {
    console.log(`El libro "${titulo}"
    fue escrito por ${nombreAutor}, 
    un escritor y ${profeciondelAutor}.
    tiene ${edadAutor} años,
    y la obra fue publicada por ${nombreEditorial} en ${ciudad}.
    su genero combina ${Genero}`);
}


mostrarLibro(libro);
