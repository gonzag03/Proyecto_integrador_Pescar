// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: FluffysHardware
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const nombreNegocio = "FluffysHardware";
const Promo = 0.15; // 15% de descuento
const horaApertura = "9:00"; // Hora de apertura del negocio
const horaCierre = "18:00"; // Hora de cierre del negocio
//Horarios tenidos en cuenta para futuras actualizaciones del codigo (agregar dias de la semana)


//Datos para Reserva

let nombreCliente = "Jack Ross";
let telefonoCliente = "555-1234";
let servicioSeleccionado = "Mantenimiento de PC";
let precioBase = 50000;
let fechaTurno = "31/10/2026";
let horaTurno = "9:30";
let cuposDisponibles = 1;
let codigoCupon = null;
let esClienteVIP = true;
let turnoConfirmado = false;
let agendaAbierta = true;


console.log(`------------------------------------------------------------------`);
console.log(`Bienvenido a ${nombreNegocio}`);
console.log(`Procesando turno para Cliente: ${nombreCliente}`);
console.log(`------------------------------------------------------------------`);


//2. REGLAS DE NEGOCIO Y LÓGICA DE DECISIÓN

//1: EVALUAR DISPONIBILIDAD DE CUPOS Y AGENDA


if (cuposDisponibles > 0 && agendaAbierta===true) {
    turnoConfirmado = true; 
    cuposDisponibles--; // Reducir cupos disponibles
    console.log(`Turno confirmado para ${nombreCliente} el ${fechaTurno} a las ${horaTurno}.`);
    console.log(`Cupos restantes: ${cuposDisponibles}`);
}else if (cuposDisponibles === 0) {
    console.log(`Lo sentimos, no hay cupos disponibles para la fecha ${fechaTurno}.`);
}else {
    console.log(`La agenda está cerrada`);
}

// 2: CALCULO DE DESCUENTOS Y TARIFA FINAL
let montoDescuento = 0;

if(turnoConfirmado===true) {
     if (esClienteVIP===true || codigoCupon === "PC15") {
        console.log(`Se aplico un 15% de descuento por categoria VIP o Cupón Válido.`);
        montoDescuento = precioBase * Promo;
    }else {
        console.log(`No se aplicó ningún descuento.`);
    }
}


const precioFinal = precioBase - montoDescuento;

//Muestra de resultados finales

if(turnoConfirmado===true) {
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBase}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinal}`);
    console.log(`----------------------------------------------------`);
    console.log(`Proceso finalizado sin emisión de cobro.`);
}else{
    console.log(`Turno no confirmado.`);
}
