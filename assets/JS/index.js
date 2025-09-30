let precio = 400000;

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio;

let cantidadSpan = document.querySelector('.cantidad');
let totalSpan = document.querySelector('.valor-total');

  function cambiarCantidad(valor) {
      let cantidad = Number(cantidadSpan.innerHTML) + valor;

      if (cantidad < 0) cantidad = 0;

      cantidadSpan.innerHTML = cantidad;
      totalSpan.innerHTML = cantidad * precio;
    }


