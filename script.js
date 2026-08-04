let productos = [
    "Mouse",
    "Teclado",
    "Monitor",
    "Impresora",
    "Auriculares"
];
productos.push("Webcam");
productos.unshift("Notebook");

let eliminado = productos.pop();
alert("Producto eliminado: " + eliminado);

let buscar = prompt("Ingrese el nombre del producto que desea buscar:");
if (productos.includes(buscar)) {
    let posicion = productos.indexOf(buscar);

    alert(buscar + " está en la posición " + posicion);

    }else{
        alert("Producto no encontrado");
    }

productos.splice(2,1,"Mouse Gamer");

function mostrarProductos() {
    for(const producto of productos) {
        console.log("Producto: " + producto);
    }
}

mostrarProductos();