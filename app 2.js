let data = JSON.parse(localStorage.getItem("moto_manager_pro_v2")) || {
moto:"",
mantenimientos:[],
fuel:[]
}

function guardarMoto(){
data.moto = motoNombre.value
guardar()
mostrarMoto()
}

function mostrarMoto(){
motoActual.innerText = data.moto ? "Moto actual: "+data.moto : ""
}

function guardarMantenimiento(){

let r = {
id: Date.now(),
fecha: fecha.value,
km: Number(km.value),
tipo: tipo.value,
coste: Number(coste.value),
proximo_km: Number(proximo_km.value)
}

data.mantenimientos.push(r)
guardar()
mostrar()
}

function guardarFuel(){

let f = {
id: Date.now(),
litros:Number(litros.value),
precio:Number(precio.value),
km:Number(kmFuel.value)
}

data.fuel.push(f)
guardar()
mostrar()
}

function guardar(){
localStorage.setItem("moto_manager_pro_v2",JSON.stringify(data))
}

function borrar(id){
data.mantenimientos = data.mantenimientos.filter(r=>r.id!==id)
guardar()
mostrar()
}

function mostrar(){

lista.innerHTML=""

data.mantenimientos.sort((a,b)=>b.km-a.km)

data.mantenimientos.forEach(r=>{

let li=document.createElement("li")

li.innerHTML = `${r.fecha} | ${r.km} km | ${r.tipo} | ${r.coste} €
<button onclick="borrar(${r.id})">❌</button>`

lista.appendChild(li)

})

estadisticas()
checkRecordatorios()

}

function estadisticas(){

let total=0
let maxKm=0
let tipos={}

data.mantenimientos.forEach(r=>{

total+=r.coste
if(r.km>maxKm) maxKm=r.km

tipos[r.tipo]=(tipos[r.tipo]||0)+r.coste

})

totalText.innerText="Total gastado mantenimiento: "+total+" €"

let costeKm = maxKm ? (total/maxKm).toFixed(3) : 0
costeKmText.innerText="Coste mantenimiento/km: "+costeKm+" €/km"

let totalFuelLitros=0

data.fuel.forEach(f=>{
totalFuelLitros+=f.litros
})

let consumo = maxKm ? (totalFuelLitros/maxKm*100).toFixed(2) : 0

consumoText.innerText="Consumo medio: "+consumo+" L/100km"

let ctx=document.getElementById("grafico")

new Chart(ctx,{
type:"pie",
data:{
labels:Object.keys(tipos),
datasets:[{data:Object.values(tipos)}]
}
})

}

function checkRecordatorios(){

let kmActual = Math.max(...data.mantenimientos.map(r=>r.km),0)

data.mantenimientos.forEach(r=>{

if(r.proximo_km && kmActual>=r.proximo_km){
alert("⚠ Mantenimiento pendiente: "+r.tipo)
}

})

}

const totalText = document.getElementById("total")
const costeKmText = document.getElementById("costeKm")
const consumoText = document.getElementById("consumo")

mostrarMoto()
mostrar()

if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('service-worker.js')
}
