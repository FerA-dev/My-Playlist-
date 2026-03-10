const myPlaylist = [{
    titulo: "¿Siempre hay que aprender?",
    url:"https://www.youtube.com/watch?v=juA0mBB7vgc",
    resumen:"En este video se explica la importancia subjetiva del aprendizaje de un lenguaje de programacion y su beneficio personal",
    tags: ["Javascript", "apx"],
    visto: true,
    dificultad:1
},
{
    titulo:"Programar es manipular datos",
    url: "https://www.youtube.com/watch?v=djaNQA0ypXQ",
    resumen:" En este video se desarrolla como se gestionan lineas de codigo con Javascript, para resolver problemas.Se explican los terminos del lenguaje de javascript,reconocer y como expresar identificadores y valores",
    tags: ["Javascript", "codigo", "apx"],
    visto: true,
    dificultad:2
},
{ 
    titulo:"La app de apps",
    url:"https://www.youtube.com/watch?v=6J8VYV_1yxY",
    resumen:" En este video se plantea a la web como la app de apps, ya que conecta todas las apps, sin necesidad de descargarlas de forma independiente",
    tags:["web", "servidor", "apx"],
    visto:true,
    dificultad:3
},
];

console.log(myPlaylist);

//reporte
console.log("Total de videos en la playlist",myPlaylist.length);

console.log("Primer video- Titulo:", myPlaylist[0].titulo);
console.log("Primer video-url:", myPlaylist[0].url);
console.log("Primer video-resumen:", myPlaylist[0].resumen);

const ultimoVideo = myPlaylist[myPlaylist.length - 1];
console.log("ultimo Video - titulo:",ultimoVideo.titulo);
console.log("ultimo Video - url:" ,ultimoVideo.url);
console.log("ultimo VIdeo - resumen:",ultimoVideo.resumen);