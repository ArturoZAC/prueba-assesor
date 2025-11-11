export function compararFechas(fechaTexto: string, fechaOperacionStr: string): string {

  const [dia, mes, anio] = fechaTexto.split('/').map(Number);
  console.log(dia, mes, anio)
  const fechaInput = new Date(anio, mes, dia);

  const fechaOperacion = new Date(fechaOperacionStr);
  console.log('FECHA Operacion', fechaOperacion.getUTCMonth() + 1, fechaOperacion.getUTCDate())
  console.log('FECHA INPUT', fechaInput.getUTCMonth(), fechaInput.getUTCDate())
  console.log(fechaInput.getUTCMonth() === fechaOperacion.getUTCMonth() + 1 && fechaInput.getUTCDate() === (fechaOperacion.getUTCDate()))
  if (fechaInput.getUTCMonth() === fechaOperacion.getUTCMonth() + 1 && fechaInput.getUTCDate() === (fechaOperacion.getUTCDate())) {
    return "FECHA OK";
  }
  return "ERROR";

}