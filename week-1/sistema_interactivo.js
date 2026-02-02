const nombre = prompt("¿Cómo te llamas?");
const edadStr = prompt("¿Cuántos años tienes?");

const edad = Number(edadStr);

if (isNaN(edad) || edadStr === "" || edadStr === null) {
    console.error("Entrada inválida: por favor ingresa un número válido para la edad.");
} else {
    if (edad < 18) {
        const mensajeMenor = `Hola ${nombre}, todavía eres menor de edad. ¡Disfruta aprendiendo!`;
        alert(mensajeMenor);
        console.log(mensajeMenor);
    } else {
        const mensajeMayor = `Hola ${nombre}, eres mayor de edad. ¡Éxitos en tus proyectos!`;
        alert(mensajeMayor);
        console.log(mensajeMayor);
    }
}