//Link Type API
const API_URL = 'https://pokeapi.co/api/v2/pokemon?&limit=1302';
const TYPE_API_URL = 'https://pokeapi.co/api/v2/type';


//===========Pokedex=========//
//Verifive execution Page 
if (typeof window !== 'undefined' && typeof document !== 'undefined') {

    //wait for the script to load
    document.addEventListener('DOMContentLoaded', () => {

        //Recup Id Pokedex
        const pokemonList = document.getElementById('pokemon-list');
        const searchInput = document.getElementById('search');
        const typeFilter = document.getElementById('type-filter');

        // Search Pokémon by name
        searchInput?.addEventListener('input', () => {
          const query = searchInput.value.toLowerCase();
          // Recup Value Filtre
          const type = typeFilter?.value || null;
          Filter(pokemonList, type, query);
        });


        // Filter Pokémon by type
        typeFilter?.addEventListener('change', async () => {
            const type = typeFilter.value;

            Filter(pokemonList, type)
        });

        //Init Detail
        fetchPokemonDetailPage();

        // Initial All Pokemon
        Filter(pokemonList, null);

        //Init Filtre
        fetchTypes(TYPE_API_URL, typeFilter)
    });
}
