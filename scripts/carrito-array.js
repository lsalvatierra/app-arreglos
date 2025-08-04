document.addEventListener("DOMContentLoaded", function(){
    const carrito = []
    const selectProducto = document.getElementById("producto")
    const btnAgregar = document.getElementById("btnagregarcarrito")
    const lista = document.getElementById("carritolista")
    const totalSpan = document.getElementById("total");

    btnAgregar.addEventListener("click", function(){
        //"Laptop,2500"
        const [nombre, precio] = selectProducto.value.split(",")
        carrito.push({nombre, precio: parseFloat(precio)})
        mostrarCarrito()
    })
    function mostrarCarrito(){
        lista.innerHTML = "";
        let sumaTotal = 0;
        carrito.forEach(
            prod => {
               let li = document.createElement("li") //<li></li>
               li.textContent = prod.nombre+"- S/. "+prod.precio
               lista.appendChild(li)
               sumaTotal += prod.precio
            })
        totalSpan.textContent = sumaTotal;
    }
})