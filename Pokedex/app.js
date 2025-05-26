//declarate API
const API_URL = 'https://pokeapi.co/api/v2/pokemon?&limit=1302';
const TYPE_API_URL = 'https://pokeapi.co/api/v2/type';

//Verifive execution html
if (typeof window !== 'undefined' && typeof document !== 'undefined') {

    //wait for the script to load
    document.addEventListener('DOMContentLoaded', () => {

        
        const pokemonList = document.getElementById('pokemon-list');
        const searchInput = document.getElementById('search');
        const typeFilter = document.getElementById('type-filter');
        let allPokemons = []; // Variable globale pour stocker tous les Pokémon

        // Search Pokémon by name
        searchInput?.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const filteredPokemons = allPokemons.filter(pokemon => pokemon.name.includes(query));
            displayPokemonsFromList(filteredPokemons, pokemonList);
        });

        // Filter Pokémon by type
        typeFilter?.addEventListener('change', async () => {
            const type = typeFilter.value;

            if (type) {
                const response = await fetch(`${TYPE_API_URL}/${type}`);
                const data = await response.json();
                const filteredPokemons = data.pokemon.map(p => p.pokemon); // Extract Pokémon from the type data

                pokemonList.innerHTML = ''; // Clear the list
                for (let pokemon of filteredPokemons) {
                    const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                    displayPokemon(pokemonData, pokemonList); // Display only Pokémon of the selected type
                }

            } else {
                // If no type is selected, display all Pokémon
                pokemonList.innerHTML = '';
                allPokemons.forEach(async (pokemon) => {
                    const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                    displayPokemon(pokemonData, pokemonList);
                });
            }
        });

        // Appel unique de fetchPokemonDetailPage
        fetchPokemonDetailPage();

        // Initial fetch calls
        fetchPokemons(API_URL, pokemonList);

        fetchTypes(TYPE_API_URL, typeFilter).then(() => {
            console.log('Types fetched and populated');
        });
    });
}

// Export functions only for testing purposes in Node.js
typeof module !== 'undefined' && (module.exports = { fetchPokemons, fetchPokemonDetails, fetchPokemonDetailPage, fetchTypes });
