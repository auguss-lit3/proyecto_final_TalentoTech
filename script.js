const contenedorProductos=document.getElementById("productos_container")
let productos=[]
let carrito=[]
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
function agregarAlCarrito(){
    const botonAgregar=document.getElementById("btn-comprar")
}
function vaciarCarrito(){
    
}
obtenerProductos();