document.addEventListener("DOMContentLoaded", function(){
    const estudiantes = []
    const txtnombre = document.getElementById("txtnombre")
    const txtnota = document.getElementById("txtnota")
    const btnagregar = document.getElementById("btnagregarestudiante")
    const lstestudiantes = document.getElementById("listaestudiantes")
    const lstaprobados = document.getElementById("aprobados")

    btnagregar.addEventListener("click", function(){
        const nombre = txtnombre.value
        const nota = parseFloat(txtnota.value)
        estudiantes.push({nombre, nota })
        mostrarEstudiantes()
    })
    
    function mostrarEstudiantes(){
        lstestudiantes.innerHTML = ""
        lstaprobados.innerHTML = ""
        estudiantes.forEach(
            estudiante => {
                let li = document.createElement("li");
                li.textContent = estudiante.nombre + " - " + estudiante.nota
                lstestudiantes.appendChild(li)
                if(estudiante.nota >= 13){
                    let liaprobados = document.createElement("li")
                    liaprobados.textContent = estudiante.nombre
                    lstaprobados.appendChild(liaprobados)
                }
            }
        )
    }
})