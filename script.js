
let saldo = 10000;
let opcion;
let salir = false;


function pedirOpcion() {
    return Number(prompt(
        "CAJERO AUTOMATICO\n\n" +
        "1. Consultar saldo\n" +
        "2. Ingresar dinero\n" +
        "3. Retirar dinero\n" +
        "4. Salir"
    ));
}
function depositar(saldoActual, monto) {
    return saldoActual + monto;
}
function retirar(saldoActual, monto) {
    if (monto > saldoActual) {
        alert("No hay suficiente saldo");
        return saldoActual;
    } else {
        return saldoActual - monto;
    }
}
const mostrarMensaje = mensaje => alert(mensaje);

while (!salir) {
    opcion = pedirOpcion();
    switch (opcion) {
        case 1:
            mostrarMensaje("Su saldo es: " + saldo);
            break;
        case 2:
            let montoDepositar = Number(prompt("Ingrese el monto a depositar:"));
            saldo = depositar(saldo, montoDepositar);
            mostrarMensaje("Su nuevo saldo es: " + saldo);

            break;
        case 3:
            let montoRetirar = Number(prompt("Ingrese el monto a retirar:"));
            saldo = retirar(saldo, montoRetirar);
            mostrarMensaje("Su nuevo saldo es: " + saldo);
            break;
        case 4:
            salir = true;
            break;
        default:
            mostrarMensaje("Opción inválida");
    }

}




mostrarMensaje("Gracias por usar el cajero automático.");