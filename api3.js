async function obtenerPokemon(nom) {
 const nombre=nom;
 const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

 const data = await res.json();
 console.log("Altura:", data.height);
 console.log("PESO:",data.weight)
}
let nom=prompt("INGRESE EL POKEMON QUE DESEA:")
obtenerPokemon(nom);