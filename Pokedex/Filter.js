let currentRequestId = 0;

async function Filter(pokemonList, type, searchQuery = "") {
    // Verifive Request
    const requestId = ++currentRequestId;

    let Pokemons = []; // Initialize variable Pokémon

    if (type) {
        const data = await fetchPokemonResponse(`${TYPE_API_URL}/${type}`);
        Pokemons = data.pokemon.map(p => p.pokemon);
        console.log(`Filtered Pokémon by type ${type}:`, Pokemons);

    } else {
        // Selecte fetch all Pokémon
        const data = await fetchPokemonResponse(API_URL);
        Pokemons = data.results;
        console.log('All Pokémon fetched:', Pokemons);
    }

    // Filter by Name
    if (searchQuery) {
      Pokemons = Pokemons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // view Pokemon in the list
    pokemonList.innerHTML = ''; // Clear the list
    for (let pokemon of Pokemons) {
        const pokemonData = await fetchPokemonResponse(pokemon.url);
        if (requestId !== currentRequestId) {
            // If a new request has been made, ignore this one
            return;
        }
        displayPokemon(pokemonData, pokemonList);
    }
}