/*fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
    .then(response => {
        if(!response.ok){
            throw new Error("could not fetch resource");
        }
        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));*/


async function fetchData() {
    try{

        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const pokemonElement = document.getElementById("PokemonImg");
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        const pokemonType = document.getElementById("pokemonType");
        if(!response.ok){
            throw new Error("could not fetch");
        }

        const data = await response.json();
        const pokemonImage = data.sprites.front_shiny;
        pokemonType.textContent = `Type is : ${data.types[0].type.name}`;
        pokemonElement.src = pokemonImage;
        pokemonElement.style.display = "block";
    }
    catch(error){
        console.error(error);
    }
}

