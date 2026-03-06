function generar(){

let datos=[]

for(let i=0;i<20;i++){

datos.push(Math.floor(Math.random()*50))

}

document.getElementById("datos").value=datos.join(",")

}

function calcular(){

let datos=document.getElementById("datos").value.split(",").map(Number)

datos.sort((a,b)=>a-b)

let suma=datos.reduce((a,b)=>a+b,0)

let media=suma/datos.length

let mediana=datos[Math.floor(datos.length/2)]

let min=Math.min(...datos)

let max=Math.max(...datos)

let rango=max-min

document.getElementById("resultados").innerHTML=

"Media: "+media+"<br>"+
"Mediana: "+mediana+"<br>"+
"Min: "+min+"<br>"+
"Max: "+max+"<br>"+
"Rango: "+rango

}