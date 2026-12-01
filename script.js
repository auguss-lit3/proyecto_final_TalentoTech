const contenedorProductos=document.getElementById("productos_container")
const contenedorContadorCarrito=document.getElementById("contador-carrito")
const contenedorListaCarrito=document.getElementById("lista-carrito")
const contenedorCarritoVacio=document.getElementById("carrito-vacio")
const contenedorTotalCarrito=document.getElementById("total-carrito")

let productos=[]
let carrito=JSON.parse(localStorage.getItem("carritoGuardado")) || [];

async function obtenerProductos(){
    try {
        const respuestaProductosApi = await fetch("https://fakestoreapi.com/products")
        if (!respuestaProductosApi.ok){
            throw new Error(`Error de servidor ${respuestaProductosApi.status}`)
        }
        const data = await respuestaProductosApi.json();
        productos = data
        mostrarProductos(data)
    } catch (error) {
        console.error("Error al obtener los productos", error);
        alert("ERROR: error al obtener los productos")
    }
}
function mostrarCarrito(){
    contenedorListaCarrito.innerHTML="";
    let total=0
    
    if (carrito.length === 0){
        contenedorCarritoVacio.hidden=false
    }
    else{
        contenedorCarritoVacio.hidden=true
        carrito.forEach(producto => {
            const subtotal=producto.price*producto.cantidad
            contenedorListaCarrito.innerHTML +=
            `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <img src="${producto.image}" alt="${producto.title}">
                <span>${producto.title}</span>
                <span>$${producto.price.toFixed(2)}x${producto.cantidad}</span>
                <strong>Subtotal: $${subtotal.toFixed(2)}</strong>
            </li>
            `
        total+=subtotal
        });
    }
    contenedorTotalCarrito.textContent="$"+total.toFixed(2)
}
function mostrarProductos(listaProductos){
    contenedorProductos.innerHTML = "";
    listaProductos.forEach((producto) => {
        contenedorProductos.innerHTML+=`
        <article class="card">
            
            <img src="${producto.image}" alt="${producto.title}">
            <h3>${producto.title}</h3>
            <p class="precio">Precio: $${producto.price.toFixed(2)}</p>
            <button onclick="agregarAlCarrito(${producto.id})" class="btn-agregar">Añadir al carrito</button>
            
        </article>`
        
    });
}
function guardarCarrito(){
    localStorage.setItem("carritoGuardado", JSON.stringify(carrito))
}
function actualizarContador(){
    let total=0
    carrito.forEach(producto => {
        total += producto.cantidad
    });
    contenedorContadorCarrito.textContent = total
}
function agregarAlCarrito(idProducto){
    const productoElegido=productos.find((producto) => producto.id === idProducto)
    
    
    const productoEncontrado=carrito.find((producto)=>producto.id === idProducto)
    if (productoEncontrado){
        productoEncontrado.cantidad+=1
    }
    else{
        carrito.push({ ...productoElegido, cantidad: 1 })
    }
    guardarCarrito()
    actualizarContador()
    mostrarCarrito()
    console.log(carrito)
}

function vaciarCarrito(){

}
mostrarCarrito();
obtenerProductos();
actualizarContador()
