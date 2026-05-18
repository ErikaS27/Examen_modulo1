function activarLuz(color){

  // Apagar todas
  document.getElementById("rojo").classList.remove("encendida");

  document.getElementById("amarillo").classList.remove("encendida");

  document.getElementById("verde").classList.remove("encendida");

  // Encender la seleccionada
  document.getElementById(color).classList.add("encendida");

}