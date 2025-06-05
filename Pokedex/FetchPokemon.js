// Fetch and display Pokémon list
async function fetchPokemons(url) {
    const data = await fetchPokemon_PokemonDetails(url);
    nextUrl = data.next;
    
    for (let pokemon of data.results) {
        const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
        return pokemonData;
    }
}

// Fetch* *Utils
async function fetchPokemonResponse(url) {
    const response = await fetch(url);
    return await response.json();
}

// Fetch and populate type filter
async function fetchTypes(TYPE_API_URL, typeFilter) {
    const data = await fetchPokemonResponse(TYPE_API_URL);
    data.results.forEach(type => {
        const option = document.createElement('option');
        option.value = type.name;
        option.textContent = type.name;
        typeFilter.appendChild(option);
    });
}

// Fetch Pokémon details for detail page
async function fetchPokemonDetailPage() {
    console.log(1); // Debugging
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (!name) return;

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
        if (!response.ok) throw new Error("Pokémon non trouvé");
    
        const data = await response.json();

        ViewPokemonDetails(data);
    
    } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        // Optionnel : Afficher un message d'erreur à l'utilisateur sur la page
        //document.getElementById('pokemon-name').textContent = "Erreur lors de la récupération des données";
    }
}