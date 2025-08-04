//Arreglos simples
let frutas = ['manzana', 'naranja', 'mango']
let edades = new Array(15, 18, 22, 30)
for(let i = 0; i < frutas.length; i++){
    console.log(frutas[i])
}
frutas.forEach(fruta => console.log(fruta))
//Arreglos de objetos
let alumnos = [
    {nombre: "Ana", nota: 18, activo: true},
    {nombre: "Pedro", nota: 15, activo: false},
    {nombre: "Juan", nota: 12, activo: true},
    {nombre: "Mario", nota: 20, activo: true},
    {nombre: "Alejandra", nota: 14, activo: true}
]
for(let i = 0; i < alumnos.length; i++){
    console.log(alumnos[i].nombre)
}

let aprobados = alumnos.filter(alu => alu.nota > 14)
aprobados.forEach(aluapro => console.log(aluapro.nombre+"-"+ aluapro.nota))
//console.log(aprobados)
