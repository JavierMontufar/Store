// let edad = 20;
// if(edad >= 18){
//     console.log("Eres mayor de edad");
// } else {
//     console.log("Eres menor de edad");
// }

let dia = Number.parseInt("20");

switch (dia) {
    case 1:
        console.log("Lunes");
        break;
    case 2:
        console.log("Martes");
        break;
    case 3:
        console.log("Miercoles");
        break;
    case 4:
        console.log("Jueves");
        break;
    case 5:
        console.log("Viernes");
        break;
    case 6:
        console.log("Sabado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Dia no valido");
        break;
}