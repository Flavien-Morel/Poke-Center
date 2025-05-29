const typeColors = {
    normal:   '#A8A77A',
    fire:     '#EE8130',
    water:    '#6390F0',
    electric: '#F7D02C',
    grass:    '#7AC74C',
    ice:      '#96D9D6',
    fighting: '#C22E28',
    poison:   '#A33EA1',
    ground:   '#E2BF65',
    flying:   '#A98FF3',
    psychic:  '#F95587',
    bug:      '#A6B91A',
    rock:     '#B6A136',
    ghost:    '#735797',
    dragon:   '#6F35FC',
    dark:     '#705746',
    steel:    '#B7B7CE',
    fairy:    '#D685AD',
    bird:     '#A98FF3'
};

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

function TypeColors(pokemon) {
    // Fonction utilitaire pour récupérer la couleur avec fallback
    const getColor = type => typeColors[type] || 'white';
    
    // Récupération des types avec fallback sur FirstType si SecondType absent
    const FirstType = pokemon.types[0].type.name;
    const SecondaryType = pokemon.types[1]?.type.name || FirstType;
    
    // Récupération des couleurs correspondantes
    const FirstColor = getColor(FirstType);
    const SecondaryColor = getColor(SecondaryType);

    return { FirstColor, SecondaryColor };
}