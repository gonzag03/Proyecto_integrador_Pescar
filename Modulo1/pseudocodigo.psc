Algoritmo ReservaTurno
	
	//Definicion de variables
	Definir  nombreCliente, telefonoCliente, codigoCupon, servicioSeleccionado, fechaTurno, horaTurno Como texto
	Definir precioBase, duracionMinutos, cuposDisponibles, descuento, precioFinal Como Numero
	Definir esClienteVIP, turnoConfirmado Como Logico
	
	cuposDisponibles <- 3
	esClienteVIP <- Verdadero
	turnoConfirmado <- Falso
	
	//Captura de datos
	Mostrar "Bienvenido a FluffysHardware"
	Mostrar "Proceso de reserva"
	Mostrar "Ingrese su nombre y apellido:"
	leer nombreCliente
	
	Mostrar "Ingrese el servicio deseado:"
	leer servicioSeleccionado
	
	Mostrar "Ingrese fecha deseada:"
	leer fechaTurno
	
	Mostrar "Ingrese horario deseado:"
	leer horaTurno
	
	Mostrar "Ingrese codigo de cupon (o presione enter para continuar)"
	leer codigoCupon
	
	
	//Validacion de disponibilidad
	
	si (cuposDisponibles > 0)
		
		Mostrar "Hay disponibilidad"
		precioBase <- 50000 //Precio del servicio seleccionado
		
		si (codigoCupon == "PC15") o (esClienteVIP == Verdadero)
			
			descuento <- precioBase * 0.15
			Mostrar "tienes un 15% de descuento en tu reserva"
		SiNo
			
			descuento <- 0
			
		FinSi
		
		precioFinal <- precioBase - descuento
		turnoConfirmado <- Verdadero
		
		//Finalizacion de reserva
		Mostrar "=========================================="
        Mostrar  "¡RESERVA CONFIRMADA CON ÉXITO!"
        Mostrar  "Cliente: ", nombreCliente
        Mostrar  "Servicio: ", servicioSeleccionado
        Mostrar  "Fecha y Hora: ", fechaTurno, " a las ", horaTurno, " hs."
        Mostrar  "Monto Final a Pagar: $", precioFinal
        Mostrar  "=========================================="
		
		
	SiNo
		//Reserva rechazada por falta de disponibilidad
		Mostrar "=========================================="
		Mostrar  "No hay disponibilidad para la fecha:" fechaTurno "a las:" horaTurno "que ha seleccionado"
		Mostrar "Por favor, ingrese otro horario"
		Mostrar "=========================================="
	FinSi
	
	
FinAlgoritmo
