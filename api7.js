async function mostrarPokemon(num) {
    const card = document.getElementById("card");
    const ID = num;

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${ID}`);
        const data = await res.json();

        const habilidades = data.abilities.map(a => a.ability.name).join(", ");

        card.innerHTML = `
            <h2>${data.name.toUpperCase()}</h2>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>PESO:</strong> ${data.weight}</p>
            <p><strong>ALTURA:</strong> ${data.height}</p>
            <p><strong>Habilidades:</strong> ${habilidades}</p>
            <img src="${data.sprites.front_default}" alt="${data.name}">
        `;
      
    } catch (error) {
        card.innerHTML = "<h3>ERROR AL OBTENER DATOS</h3>";
    }
}

let num = prompt("INGRESE EL ID POKEMON A BUSCAR");

if(num) {
    mostrarPokemon(num);
}