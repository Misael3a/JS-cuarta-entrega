// Ejercicio 1

// Declara una variable llamada nombre usando let y asígnale tu nombre.

// Luego muestra el resultado con console.log().

// Salida esperada:


// let nombre = ("alexandra")
// console.log(nombre)

// let nombre1 = ("misael")
// console.log(nombre1)

// let nombre2 = ("santiago")
// console.log(nombre2)

// let nombre3 = ("fiama")
// console.log(nombre3)

// let edad = (22)
// console.log(edad)



// Ejercicio 2

// Declara una constante llamada pais con el valor "Argentina".

// Muéstrala en consola.

// const pais = ("argentina")
// console.log(pais)



// Ejercicio 3

// Declara las siguientes variables usando let:

// edad
// ciudad
// estudiante

// Asigna valores y muéstralos.

// let edad = (26)
// console.log(edad)

// let ciudad = ("Rosario")
// console.log(ciudad)

// let estudiante = ("Mas fachero")
// console.log(estudiante)


// Nivel 2: Cambiar valores
// Ejercicio 4

// Declara:

// let edad = 20;

// Después cambia el valor por:

// 21

// Imprime ambas edades.

// let edad = (20)
// console.log(edad)

// edad = (21)
// console.log(edad)

// Ejercicio 5

// ¿Qué ocurre aquí?

// const pais = "Argentina";

// pais = "Chile";

// Intenta ejecutarlo y explica el error.

// const pais = ("argentina")
// pais = ("chile")
// console.log(pais)

// el error es que un const no se puede modificar

// Ejercicio 6

// Crea las siguientes variables:

// let nombre
// let apellido
// let edad

// Luego imprime una frase como:

// Hola, soy Misael Acosta y tengo 20 años.

// let nombre = ("Misael")
// let apellido = ("Acosta")
// let edad = (26)

// console.log("Hola soy "+nombre+" "+apellido+" y tengo "+edad+" años")


// const nombre = (prompt ("Cual es tu nombre?"))
// const apellido = (prompt ("Cual es tu apellido?"))
// const edad = (prompt ("Cual es tu edad?"))
// const pais = (prompt ("Cual es tu pais?"))
// const profesion = (prompt ("Cual es tu profesion?"))


// const MensajeBienvenida = 
// "Hola, soy " + nombre + " " + apellido + ".\n" + 
// "Tengo " + edad + " años.\n" +
// "Vivo en " + pais + ".\n" +
// "Soy "+profesion
// alert(MensajeBienvenida)

// const marca = ("Fiat")
// const modelo = ("Siena")
// const año = (2007)
// let color = ("Azul")
// let kilometros = (140000)

// console.log (
//     "El auto es un " + marca + "\n" +
//     "es de modelo " + modelo + "\n" + 
//     "y del año " + año + "." + "\n" +
//     "El color del mismo es " + color + "\n" +
//     "y tiene " + kilometros + " kilometros recorridos."
// )

// color = ("Gris")
// kilometros = (160000)

// console.log (
//     "El auto es un " + marca + "\n" +
//     "es de modelo " + modelo + "\n" + 
//     "y del año " + año + "." + "\n" +
//     "El color del mismo es " + color + "\n" +
//     "y tiene " + kilometros + " kilometros recorridos."
// )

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