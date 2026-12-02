/*DOM*/
const contenedorProductos=document.getElementById("productos_container")
const contenedorContadorCarrito=document.getElementById("contador-carrito")
const contenedorListaCarrito=document.getElementById("lista-carrito")
const contenedorCarritoVacio=document.getElementById("carrito-vacio")
const contenedorTotalCarrito=document.getElementById("total-carrito")
const contenedorMensajeCompra=document.getElementById("mensaje-compra")
const contenedorForm=document.getElementById("form-contacto")
const contenedorNombreForm=document.getElementById("nombre")
const contenedorEmailForm=document.getElementById("email")
const contenedorMensajeForm=document.getElementById("mensaje")
const contenedorMensajeFormStatus=document.getElementById("mensaje-form")
/* */
contenedorForm.addEventListener("submit", (evento) => {

    if (contenedorNombreForm.value.trim() === "") {          
        contenedorMensajeFormStatus.textContent = "Ingresá tu nombre."
        evento.preventDefault()
        return
    }

    if (!contenedorEmailForm.value.includes("@")) {         
        contenedorMensajeFormStatus.textContent = "Ingresá un correo válido."
        evento.preventDefault()
        return
    }

    if (contenedorMensajeForm.value.trim() === "") {                       
        contenedorMensajeFormStatus.textContent = "Escribí tu mensaje."
        evento.preventDefault()
        return
    }

    contenedorMensajeFormStatus.textContent = ""                    
})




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
function cambiarCantidad(id, cambio){
    
    const productoCarrito=carrito.find((item) => item.id === id)
    productoCarrito.cantidad+=cambio
    if(productoCarrito.cantidad<=0){
        eliminarProducto(id)
    }
    guardarCarrito()
    actualizarContador()
    mostrarCarrito()
}
function eliminarProducto(id){
    const carritoNuevo=[]
    carrito.forEach((item) => {
        if (item.id!==id) {
            carritoNuevo.push(item)
        }
        
    });
    carrito=carritoNuevo
    guardarCarrito()
    actualizarContador()
    mostrarCarrito()
}
function vaciarCarrito(){
    carrito = []

    guardarCarrito()
    actualizarContador()
    mostrarCarrito()
}
function comprarCarrito(){
    if (carrito.length===0){
        alert("Carrito vacio! Agregue productos para avanzar")
        return
    }
    const totalCompra=contenedorTotalCarrito.textContent
    vaciarCarrito()
    contenedorMensajeCompra.textContent=`Compra completada! Total: ${totalCompra}`
    contenedorMensajeCompra.hidden=false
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
                <button onclick="cambiarCantidad(${producto.id}, 1)" class="btn btn-sm btn-outline-secondary" aria-label="Agregar una unidad">+</button>
                <button onclick="cambiarCantidad(${producto.id}, -1)" class="btn btn-sm btn-outline-secondary" aria-label="Quitar una unidad">-</button>
                <button onclick="eliminarProducto(${producto.id})" class="btn btn-sm btn-outline-danger" aria-label="Eliminar producto">Eliminar producto</button>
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
    contenedorMensajeCompra.hidden=true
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
}

mostrarCarrito();
obtenerProductos();
actualizarContador()
