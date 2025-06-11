// Load more Pokémon when reaching the bottom of the page
        // Display Pokémon from the global list
async function displayPokemonsFromList(pokemonListToDisplay, pokemonList) {
  pokemonList.innerHTML = '';
  const pokemonDataArray = await Promise.all(
    pokemonListToDisplay.map(pokemon => fetchPokemon_PokemonDetails(pokemon.url))
  );
  pokemonDataArray.forEach(pokemonData => displayPokemon(pokemonData, pokemonList));
}

        
// Display a Pokémon in the list (with duplicate check)
function displayPokemon(pokemon, pokemonList) {
    // Vérifie si le Pokémon est déjà affiché
    if (document.querySelector(`.pokemon[data-name="${pokemon.name}"]`)) {
        return;
    }
    
    const { FirstColor, SecondaryColor } = TypeColors(pokemon);

    const div = document.createElement('div');
    div.classList.add('pokemon');
    div.setAttribute('data-name', pokemon.name); // Ajoute un attribut pour identifier le Pokémon
    
    // Ajoute le style inline pour le background dynamique
    div.style.background = `linear-gradient(135deg, ${FirstColor} 0% 50%, ${SecondaryColor} 50% 100%)`;

    div.onclick = () => {
        window.location.href = 'detail.html?name=' + pokemon.name;
    };

    div.innerHTML = `
        <div class="pokemon-image">
            <img src="${pokemon.sprites.front_default}" alt="Image non disponibale">
        </div>
        <div class="pokemon-title">${pokemon.name}</div>
        <!--<a href="detail.html?name=${pokemon.name}">Voir détails</a>-->
        `;
    pokemonList.appendChild(div);
}
