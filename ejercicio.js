const number = 3;
const gato = "tricolor";
console.log(number);
console.log(gato);
const numberMenorA3 = number < 3;
console.log(numberMenorA3)
const estricolor = gato === "gris";
console.log(estricolor);
console.log(numberMenorA3,estricolor);

//primer ejemplo
const numero = 10;
const palabra = "Manzana";
console.log(numero);
console.log(palabra);
const numeroMayorA10 = numero > 10;
const esManzana = palabra === "Manzana";
console.log(numeroMayorA10,esManzana);

// prueba de null
let variableSinValor;
const primerTipo = typeof variableSinValor;
variableSinValor = null;
const segundoTipo = typeof variableSinValor;
console.log(primerTipo,segundoTipo);

//ejercicio saludo
const nombre = "Karen";
const ciudad = "Rosario";
console.log(nombre);
console.log(ciudad);
const mensaje = `Hola ${nombre} como va todo en ${ciudad}?`;
console.log(mensaje);

//objeto terminator
const tituloTerminator2 = "Terminator 2";
const añoDeEstreno = 1991;
const duracionMinutosTerminator2 = 137; 
console.log(tituloTerminator2);
console.log(añoDeEstreno);
console.log(duracionMinutosTerminator2);
const terminator = {
  titulo: "Terminator 2", 
  estreno: 1991, 
  duracionMinutos: 137,
};
console.log(terminator);

//objeto inception
const tituloInception = "Inception";
const estreno = 2010;
const duracion = 148;
console.log(tituloInception);
console.log(estreno);
console.log(duracion);
const inception = {
    titulo: "inception",
    estreno: 2010,
    duracionMinutos: 148, 
};
console.log(inception);

//objeto yo

const yo = {
    nombre: "Fernanda",
    apellido: "Perez",
    edad:25,
    ciudad: "Santiago del Estero"
};
console.log(yo);

//objeto otraPersona 

const otraPersona = {
    nombre: "Maria",
    apellido: "Cardozo",
    edad:28,
    ciudad: "Santiago del Estero"
};
console.log("datosDe:",otraPersona.nombre);
console.log(otraPersona);

// objeto correccion pelicula
const peli = {
    titulo:"Jurassic Park",
    estreno: 1994,
};
console.log("Data erronea", peli.estreno);
    peli.estreno = 1993;
    peli.director = "Steven Spielberg";
console.log("Data correcta",peli);


//array meses
const meses =[ "enero" , "febrero" , "marzo","abril","mayo", "junio","julio","agosto","septiembre",
"octubre","noviembre","diciembre",
];
const mesActual= 2;
console.log("mesActual", meses[mesActual]);

// arrays carrito 
const carrito = [{
    articulo: "Maceta" ,
    price: 500,
    cantidad: 1,
},
{
    articulo: "Tierra",
    price: 100,
    cantidad:  1,
}
];
console.log("Hasta aca hay", carrito.length, "Productos en el carrito");
carrito[carrito.length] = {
    articulo: "Fertilizante",
    price: 200,
    cantidad: 1,
};
console.log("Ahora hay",carrito.length,"Productos en el carrito");

const carritoTecnologia = [{
    articulo:"Laptop",
    price: 1000,
    cantidad: 1,
},
{
    articulo:"Mouse",
    price: 50,
    cantidad: 2,
}
];
console.log("Ahora hay",carritoTecnologia.length,"Productos en el carrito");

carritoTecnologia[carritoTecnologia.length] = {
    articulo:"Teclado",
    price: 150,
    cantidad: 1,
};
console.log("Ahora hay",carritoTecnologia.length, "Productos en el carrito");


// ejer yo objeto

const Fernanda = {
Apellido :"Acuña",
Edad :25,
Pais : "Argentina",
Profesion : "Maestro",
sabeManejar : true,
mascotas : {
        gatos: 3,
        perros: 2,
},
Hobbies : ["deportes", "cocinar", "dormir"],
tocaInstrumentos : false,
nivelDeIngles : "Basico" ,
Ciudad : "Santiago",
redesSociales : {
    instagram : "fer",
    tiktok: "fer",
    twitter: "ferTwitter"
},
peliculasFavoritas : ["hotel transilvania", "orgullo y prejuicio","adaline"],
comidasFavoritas : ["helado", "milanesa", "pastaflora"],
sabeCocinar : true,
diaDeLaSemanaFavorito : "viernes",
objetivosPorCumplir : ["aprender ingles", "aprender a programar","mejorar idiomas"]
};
console.log(Fernanda);