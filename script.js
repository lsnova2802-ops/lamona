let productos=[
{
nombre:"Marrano reproductor",
precio:900000,
descripcion:"Excelente genética",
imagen:["1.jpeg","1.jpeg","1.jpeg"],
vendido:false
},
{
nombre:"Marrano de ceba",
precio:600000,
descripcion:"Ideal para engorde",
imagen:["2.jpeg","2.jpeg","2.jpeg"],
vendido:false
},
{
nombre:"Lechón",
precio:300000,
descripcion:"Saludable y fuerte",
imagen:["1.jpeg","3.jpeg"],
vendido:false
}
];

let carrito=[];

/* BUSCADOR */

function filtrarProductos(){

let texto=document.getElementById("buscador").value.toLowerCase();

const catalogo=document.getElementById("catalogo");

catalogo.innerHTML="";

productos.forEach((p,index)=>{

if(p.nombre.toLowerCase().includes(texto)){

crearCard(p,index);

}

});

}

/* CREAR TARJETAS */

function crearCard(p,index){

const catalogo=document.getElementById("catalogo");

let estado=p.vendido ? "VENDIDO" : "DISPONIBLE";

let boton=p.vendido ? "No disponible" : "Comprar por WhatsApp";

let disabled=p.vendido ? "disabled" : "";

catalogo.innerHTML+=`

<div class="card">

<div class="miniGaleria">

${p.imagen.map(img=>`<img src="${img}">`).join("")}

</div>

<h3>${p.nombre}</h3>

<p>${p.descripcion}</p>

<p><b>$${p.precio}</b></p>

<p class="estado ${estado}">${estado}</p>

<button ${disabled} onclick="agregarCarrito(${index})">

${boton}

</button>

</div>

`;

}

/* MOSTRAR PRODUCTOS */

function mostrarProductos(){

const catalogo=document.getElementById("catalogo");

catalogo.innerHTML="";

productos.forEach((p,index)=>{

crearCard(p,index);

});

}

/* CARRITO */

function toggleCarrito(){

document.getElementById("carrito").classList.toggle("activo");

}

function agregarCarrito(index){

if(productos[index].vendido) return;

carrito.push(productos[index]);

actualizarCarrito();

}

/* ACTUALIZAR CARRITO */

function actualizarCarrito(){

const lista=document.getElementById("listaCarrito");

lista.innerHTML="";

carrito.forEach((p,i)=>{

lista.innerHTML+=`

<p>
${p.nombre} - $${p.precio}

<button onclick="eliminarProducto(${i})">

❌

</button>

</p>

`;

});

document.getElementById("contador").innerText=carrito.length;

}

/* ELIMINAR */

function eliminarProducto(i){

carrito.splice(i,1);

actualizarCarrito();

}

/* FINALIZAR COMPRA */

function finalizarCompra(){

let mensaje="Hola quiero comprar:%0A";

carrito.forEach(p=>{

mensaje+=`- ${p.nombre} $${p.precio}%0A`;

});

/* MARCAR COMO VENDIDOS */

carrito.forEach(p=>{

let prod=productos.find(x=>x.nombre===p.nombre);

if(prod){

prod.vendido=true;

}

});

window.open(`https://wa.me/573000000000?text=${mensaje}`);

carrito=[];

actualizarCarrito();

mostrarProductos();

document.getElementById("gracias").style.display="block";

setTimeout(()=>{

document.getElementById("gracias").style.display="none";

},4000);

}

/* CARRUSEL */

let slideActual=0;

setInterval(()=>{

const slides=document.querySelectorAll(".slide");

slides[slideActual].classList.remove("activo");

slideActual++;

if(slideActual>=slides.length){

slideActual=0;

}

slides[slideActual].classList.add("activo");

},4000);

/* HISTORIA */

function mostrarHistoria(){

document.getElementById("historia").style.display="block";

}

function ocultarHistoria(){

document.getElementById("historia").style.display="none";

}

/* INICIAR */

mostrarProductos();