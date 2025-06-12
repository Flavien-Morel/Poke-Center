//List Color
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

//Recup Color Specie
function TypeColors(pokemon) {
    // Conv type en color
    const getColor = type => typeColors[type] || 'white';
    
    // Recup First and Secondary Specie
    const FirstType = pokemon.types[0].type.name;
    const SecondaryType = pokemon.types[1]?.type.name || FirstType;
    
    // Recup First and Secondary Color Specie
    const FirstColor = getColor(FirstType);
    const SecondaryColor = getColor(SecondaryType);

    return { FirstColor, SecondaryColor };
}

// Fetch Response
async function fetchPokemonResponse(url) {
    const response = await fetch(url);
    return await response.json();
}