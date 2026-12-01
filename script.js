const contenedorProductos=document.getElementById("productos_container")
const contenedorContadorCarrito=document.getElementById("contador-carrito")
let productos=[]
let carrito=JSON.parse(localStorage.getItem("carritoGuardado")) || [];
actualizarContador()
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
    contenedorContadorCarrito.textContent = total
    });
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
    console.log(carrito)
}

function vaciarCarrito(){

}
obtenerProductos();
actualizarContador()