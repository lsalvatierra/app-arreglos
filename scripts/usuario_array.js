document.addEventListener("DOMContentLoaded", function(){
    const usuarios = [
        {nombre: "Carlos", correo: "carlos@gmail.com"},
        {nombre: "Mario", correo: "mario@gmail.com"},
        {nombre: "Carla", correo: "carla@gmail.com"},
        {nombre: "María", correo: "maria@gmail.com"},
        {nombre: "Juan", correo: "juan@gmail.com"},
        {nombre: "Diego", correo: "diego@gmail.com"},
        {nombre: "Franco", correo: "franco@gmail.com"}
    ]
    const txtcorreo = document.getElementById("txtcorreobuscar")
    const btnbuscar = document.getElementById("btnbuscarusuario")
    const resultado = document.getElementById("resultadobusqueda")
    btnbuscar.addEventListener("click", function(){
        const correo = txtcorreo.value
        const encontrado = usuarios.find(user => user.correo === correo)
        resultado.textContent = encontrado ? "Usuario encontrado : " + encontrado.nombre : "Correo no registrado"
    })
})