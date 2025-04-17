//declarate API
const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const TYPE_API_URL = 'https://pokeapi.co/api/v2/type';

//Verifive execution html
if (typeof window !== 'undefined' && typeof document !== 'undefined') {

    //wait for the script to load
    document.addEventListener('DOMContentLoaded', () => {

        
        const pokemonList = document.getElementById('pokemon-list');
        const searchInput = document.getElementById('search');
        const typeFilter = document.getElementById('type-filter');
        const loadMoreButton = document.getElementById('load-more');
        let nextUrl = API_URL + '?limit=20';
        let allPokemons = []; // Variable globale pour stocker tous les Pokémon

        // Fetch and display Pokémon list
        async function fetchPokemons(url) {
            const data = await fetchPokemon_PokemonDetails(url);
            nextUrl = data.next;
            
            for (let pokemon of data.results) {
                const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                displayPokemon(pokemonData);
            }
        }

        // Fetch* *Utils
        async function fetchPokemon_PokemonDetails(url) {
            const response = await fetch(url);
            return await response.json();
        }

        // Display a Pokémon in the list (with duplicate check)
        function displayPokemon(pokemon) {
            // Vérifie si le Pokémon est déjà affiché
            if (document.querySelector(`.pokemon[data-name="${pokemon.name}"]`)) return;

            const div = document.createElement('div');
            div.classList.add('pokemon');
            div.setAttribute('data-name', pokemon.name); // Ajoute un attribut pour identifier le Pokémon
            div.innerHTML = `
                <img src="${pokemon.sprites.front_default}" alt="Image non disponible">
                <p>${pokemon.name}</p>
                <a href="detail.html?name=${pokemon.name}">Voir détails</a>
            `;
            pokemonList.appendChild(div);
        }

        // Load more Pokémon on button click
        loadMoreButton?.addEventListener('click', () => {
            if (nextUrl) {
                fetchPokemons(nextUrl).then(() => {
                    if (!nextUrl) {
                        loadMoreButton.disabled = true; // Disable the button if no more Pokémon to load
                        loadMoreButton.textContent = 'Aucun autre Pokémon à charger';
                    }
                });
            }
        });

        // Load more Pokémon when reaching the bottom of the page
        window.addEventListener('scroll', () => {
            // Disable auto-scroll loading if a filter is applied
            if (typeFilter?.value) return;

            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
                // Vérifie si on est proche du bas de la page
                if (nextUrl) {
                    fetchPokemons(nextUrl).then(() => {
                        if (!nextUrl) {
                            loadMoreButton.disabled = true; // Disable the button if no more Pokémon to load
                            loadMoreButton.textContent = 'Aucun autre Pokémon à charger';
                        }
                    });
                }
            }
        });

        
        // Display Pokémon from the global list
        function displayPokemonsFromList(pokemonListToDisplay) {
            pokemonList.innerHTML = ''; // Réinitialiser la liste
            pokemonListToDisplay.forEach(async (pokemon) => {
                const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                displayPokemon(pokemonData);
            });
        }

        // Search Pokémon by name
        searchInput?.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            const filteredPokemons = allPokemons.filter(pokemon => pokemon.name.includes(query));
            displayPokemonsFromList(filteredPokemons);
        });

        // Filter Pokémon by type
        typeFilter?.addEventListener('change', async () => {
            const type = typeFilter.value;
            loadMoreButton.disabled = false; // Re-enable the button for new type selection
            loadMoreButton.textContent = 'Charger plus'; // Reset button text

            if (type) {
                const response = await fetch(`${TYPE_API_URL}/${type}`);
                const data = await response.json();
                const filteredPokemons = data.pokemon.map(p => p.pokemon); // Extract Pokémon from the type data

                pokemonList.innerHTML = ''; // Clear the list
                for (let pokemon of filteredPokemons) {
                    const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                    displayPokemon(pokemonData); // Display only Pokémon of the selected type
                }

                // Disable the button if all Pokémon of the type are loaded
                loadMoreButton.disabled = true;
                loadMoreButton.textContent = 'Tous les Pokémon de ce type sont chargés';
            } else {
                // If no type is selected, display all Pokémon
                pokemonList.innerHTML = '';
                allPokemons.forEach(async (pokemon) => {
                    const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
                    displayPokemon(pokemonData);
                });

                // Re-enable the button for loading more Pokémon
                loadMoreButton.disabled = false;
                loadMoreButton.textContent = 'Charger plus';
            }
        });

        // Fetch and populate type filter
        async function fetchTypes() {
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
                const response = await fetch(`${API_URL}/${name.toLowerCase()}`);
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

        // Fetch and store all Pokémon
        async function fetchAllPokemons() {
            let url = API_URL + '?limit=10000'; // Récupérer tous les Pokémon
            const response = await fetch(url);
            const data = await response.json();
            allPokemons = data.results; // Stocker tous les Pokémon dans la variable globale
        }

        // Appel unique de fetchPokemonDetailPage
        fetchPokemonDetailPage();

        // Initial fetch calls
        fetchAllPokemons().then(() => {
            fetchPokemons(nextUrl); // Charger les 20 premiers Pokémon pour l'affichage initial
        });
        fetchTypes();
    });
}

// Export functions only for testing purposes in Node.js
typeof module !== 'undefined' && (module.exports = { fetchPokemons, fetchPokemonDetails });
