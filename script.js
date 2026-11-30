const contenedorProductos=document.getElementById("productos_container")
let productos=[]

async function obtenerProductos{
    try {
        const respuestaProductosApi = await fetch("https://fakestoreapi.com/products")
        .then((respuestaProductosApi)=>{
            if(!respuestaProductosApi.ok){
                throw new Error("Error de servidor")
            }
        })
        const data = await respuestaProductosApi.json();
        
    } catch (error) {
        
    }
}
