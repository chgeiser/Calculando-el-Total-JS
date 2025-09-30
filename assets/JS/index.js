precio = 400000;


cantidadSpan = document.querySelector(".cantidad").innerHTML;
console.log('cantidad: ' + cantidadSpan)

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;


total = (Number(precio) * Number(cantidadSpan));
console.log('total: ' + total)
document.querySelector(".valor-total").innerHTML = total; 
