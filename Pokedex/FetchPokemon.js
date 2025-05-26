// Fetch and display Pokémon list
async function fetchPokemons(url, pokemonList) {
    const data = await fetchPokemon_PokemonDetails(url);
    nextUrl = data.next;
    
    for (let pokemon of data.results) {
        const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
        displayPokemon(pokemonData, pokemonList);
    }
}

// Fetch* *Utils
async function fetchPokemon_PokemonDetails(url) {
    const response = await fetch(url);
    return await response.json();
}

// Fetch and populate type filter
async function fetchTypes(TYPE_API_URL, typeFilter) {
    const response = await fetch(TYPE_API_URL);
    const data = await response.json();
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
    
        // Nom du Pokémon
        document.getElementById('pokemon-name').textContent = data.name;
    
        // Image du Pokémon : Vérifie si 'sprites' existe et si 'front_default' est défini
        const pokemonImage = data.sprites?.front_default;
        if (pokemonImage) {
            document.getElementById('pokemon-image').src = pokemonImage;
            document.getElementById('pokemon-image').alt = data.name;
        } else {
            document.getElementById('pokemon-image').alt = "Image non disponible";
            // Optionnel : Ajouter une image par défaut si l'image n'est pas disponible
            document.getElementById('pokemon-image').src = 'default-image-url.jpg'; // URL de l'image par défaut
        }
    
        // Types du Pokémon : Vérifie si 'types' existe
        if (data.types && data.types.length > 0) {
            document.getElementById('pokemon-types').textContent = data.types.map(t => t.type.name).join(', ');
        } else {
            document.getElementById('pokemon-types').textContent = "Types non disponibles";
        }
        
        // Mouvements du Pokémon : Vérifie si 'moves' existe et montre uniquement les 10 premiers
        if (data.moves && data.moves.length > 0) {
            document.getElementById('pokemon-moves').textContent = data.moves.map(m => m.move.name).slice(0, 10).join(', ');
        } else {
            document.getElementById('pokemon-moves').textContent = "Mouvements non disponibles";
        }
    
    } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
        // Optionnel : Afficher un message d'erreur à l'utilisateur sur la page
        document.getElementById('pokemon-name').textContent = "Erreur lors de la récupération des données";
    }
}