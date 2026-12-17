const inventarioLibros = [
 {Titulo: "La cuadra", Autor: "Gilmer Mesa", disponible: false},
 {Titulo: "El principito", Autor: "Exupery", disponoble: true},
 {Titulo: "La rebelion de las ratas", Autor: "Fernando Sotos", disponible: false},
 {Titulo: "Mis confesiones", Autor: "Maximo", disponible: true},
 {Titulo: "Mafalda", Autor: "Quino", disponible: true},

];

 inventarioLibros.push = {Titulo:"Memnto mori", Autor: "Cesar perez"};
 const reservaLibros = {...inventarioLibros};

 reservaLibros.push = {Titulo: "Vuelo nocturno", Autor: "Antoine"}

console.log(inventarioLibros);
console.log(reservaLibros);

const {Titulo, Autor} = reservaLibros[0]
 console.log(reservaLibros[0]);
 const Recomendado = "Estimado usuario, el libro recomendado por su gran vuelo es" 

console.log(reservaLibros[0]&& {Titulo,Autor});

