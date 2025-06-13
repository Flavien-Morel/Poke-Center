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
    // Verifive with duplicate check
    if (document.querySelector(`.pokemon[data-name="${pokemon.name}"]`)) {
        return;
    }

    //Recup Color Specie
    const { FirstColor, SecondaryColor } = TypeColors(pokemon);

    const div = document.createElement('div');
    div.classList.add('pokemon');
    div.setAttribute('data-name', pokemon.name); // add attribute name pokemon

    //Backround Pokemon Pokedex 
    div.style.background = `linear-gradient(135deg, ${FirstColor} 0% 50%, ${SecondaryColor} 50% 100%)`;

    //Detect redirection Detail
    div.onclick = () => {
        window.location.href = '../../pages/Pokedex/detail.html?name=' + pokemon.name;
    };

    //View conteneur Pokemon
    div.innerHTML = `
        <div class="pokemon-image">
            <img src="${pokemon.sprites.front_default}" alt="Image non disponibale">
        </div>
        <div class="pokemon-title">${pokemon.name}</div>
        <!--<a href="detail.html?name=${pokemon.name}">Voir détails</a>-->
        `;
    pokemonList.appendChild(div);
}
