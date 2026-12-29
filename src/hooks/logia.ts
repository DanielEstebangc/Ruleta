let opciones: string[] = ["Cafe gratitud","Somos waffleria","Grosella","Original beef express","Café guagua- comfama ","Q chingón","Royers burger","Sushi","Café de santa ana","rustiko","Waipa","Capira papitas","Milkshake- bello ","Pigasus","Pickzaclub- cc florida","Pizzeria casoria","Bb.q chiken","Classic Diner"]

const segundos = obtenersegundos();

const indice = obtenerIndiceConSegundos(opciones.length , segundos);

imprimirOpciones(opciones);

imprimirelegida (indice, opciones);



// funciones

function obtenersegundos(): number {
  const ahora: Date = new Date();
  const segundos: number = ahora.getSeconds();

return segundos;
}


function obtenerIndiceConSegundos(longitudArray: number ,segundos: number): number {
  return segundos % longitudArray;
}



function imprimirOpciones(opciones: string[]): void{

opciones.forEach((opcion, indice) => {
  console.log(`${indice + 1}. ${opcion}`);
});
}

function imprimirelegida(indice: number, opciones: string[]): void {

const elegida = opciones[indice]; 
console.log(`Opción elegida: ${elegida}`);
}
