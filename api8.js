 async function  mostrarEstacs(bus) {
  const ID=bus
  const name=bus
const card=  document.getElementById("card") 
   try{
     const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`)
     const response= await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
     const data= await res.json()
     const datos= await response.json()
     if(bus>=0)
        res
    else
        response
    
    const tipo=data.type[0].type.name();
    card.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>PESO:</strong> ${data.weight}</p>
            <p><strong>ALTURA:</strong> ${data.height}</p>
            <p><strong>Habilidades:</strong> ${tipo}</p>
            <img src="${data.sprites.front_default}" alt="${data.type}">
        `;
   } catch (error){
            card.innerHTML = "<h3>ERROR AL OBTENER DATOS</h3>";

   }
}

 const bus=prompt("INGRESE EL ID o NOMBRE:")
 