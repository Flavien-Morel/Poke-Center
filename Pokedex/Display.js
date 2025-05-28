        // Load more Pokémon when reaching the bottom of the page
        // Display Pokémon from the global list
function displayPokemonsFromList(pokemonListToDisplay, pokemonList) {
    console.log(pokemonListToDisplay);
    pokemonList.innerHTML = ''; // Réinitialiser la liste
    pokemonListToDisplay.forEach(async (pokemon) => {
        const pokemonData = await fetchPokemon_PokemonDetails(pokemon.url);
        //console.log(pokemonData);
        displayPokemon(pokemonData, pokemonList);
    });
}
        
// Display a Pokémon in the list (with duplicate check)
function displayPokemon(pokemon, pokemonList) {
    // Vérifie si le Pokémon est déjà affiché
    if (document.querySelector(`.pokemon[data-name="${pokemon.name}"]`)) {
        return;
    }
    
    //console.log(`Displaying Pokémon: ${pokemon.name}`);

    const div = document.createElement('div');
    div.classList.add('pokemon');
    div.setAttribute('data-name', pokemon.name); // Ajoute un attribut pour identifier le Pokémon
    div.innerHTML = `
        <div class="pokemon-image">
            <img src="${pokemon.sprites.front_default}" alt="Image non disponibale">
        </div>
        <div class="pokemon-title">${pokemon.name}</div>
        <!--<a href="detail.html?name=${pokemon.name}">Voir détails</a>-->
        `;
    pokemonList.appendChild(div);
}