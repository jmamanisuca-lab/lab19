async function listaPokemon(list) {
   try {
     const res=  await fetch(list);
      if(!res.ok){
        throw new Error (`ERROR:${response.status}`)
      }
      const data=await res.json()
       console.log(data);
    } catch(error){
        console.error("HUBO UN ERROR AL OBTENER DATOS:", error)
    }
}
const list = `https://pokeapi.co/api/v2/pokemon?limit=20`
listaPokemon(list)

