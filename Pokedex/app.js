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

            Filter(pokemonList, type)
        });

        // Appel unique de fetchPokemonDetailPage
        fetchPokemonDetailPage();

        // Initial fetch calls
        //fetchPokemons(API_URL, pokemonList);
        Filter(pokemonList, null); // Display all Pokémon initially

        fetchTypes(TYPE_API_URL, typeFilter).then(() => {
            console.log('Types fetched and populated');
        });
    });
}

// Export functions only for testing purposes in Node.js
typeof module !== 'undefined' && (module.exports = { fetchPokemons, fetchPokemonDetailPage, fetchTypes, Filter });
