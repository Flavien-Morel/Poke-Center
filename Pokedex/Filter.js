let currentRequestId = 0;

async function Filter(pokemonList, type, searchQuery = "") {
    // Incrémente le token à chaque appel
    const requestId = ++currentRequestId;

    //const response = none
    let Pokemons = []; // Initialize an empty array to hold Pokémon

    if (type) {
        response = await fetch(`${TYPE_API_URL}/${type}`);
        const data = await response.json();
        Pokemons = data.pokemon.map(p => p.pokemon); // Extract Pokémon from the type data
        console.log(`Filtered Pokémon by type ${type}:`, Pokemons);

    } else {
        // If no type is selected, fetch all Pokémon
        response = await fetch(API_URL);
        const data = await response.json();
        Pokemons = data.results // Extract Pokémon from the type data
        console.log('All Pokémon fetched:', Pokemons);
    }

    // Filtre par nom si une recherche est saisie
    if (searchQuery) {
      Pokemons = Pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

           
    //console.log(`Filtered Pokémon by type ${type}:`, filteredPokemons);

    pokemonList.innerHTML = ''; // Clear the list
    for (let pokemon of Pokemons) {
        const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
        console.log(pokemonData);
        if (requestId !== currentRequestId) {
            // If a new request has been made, ignore this one
            return;
        }
        displayPokemon(pokemonData, pokemonList); // Display only Pokémon of the selected type
    }
}