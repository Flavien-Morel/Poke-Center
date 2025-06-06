function Version(versions) {
  const Versions = [];

  for (const genKey in versions) {
    const gen = versions[genKey];
    for (const versionKey in gen) {
      if (gen[versionKey].front_default !== null) {
        Versions.push({ name: formatPokemonTitle(versionKey), key: gen[versionKey].front_default.replace(/\/$/, '').split('/').slice(-3, -1).join('/') });
      }
    }
  }

  Versions.push(
    { name: "Let's Go Pikachu/Eevee", key: "other/official-artwork" },
    { name: "Sword/Shield", key: "other/official-artwork" },
    { name: "Brilliant Diamond/Shining Pearl", key: "other/official-artwork" },
    { name: "Scarlet/Violet", key: "other/official-artwork" },
    { name: "Official-artwork", key: "official-artwork" }
  );

  function formatPokemonTitle(str) {
    if (!str.includes('-')) {
      // Pas de tiret : majuscule au début
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
    // Découper sur les tirets
    const parts = str.split('-');
    const mid = Math.floor(parts.length / 2);

    // Première moitié
    const first = parts.slice(0, mid).map(
      w => w.charAt(0).toUpperCase() + w.slice(1)
    ).join(' ');

    // Deuxième moitié
    const second = parts.slice(mid).map(
      w => w.charAt(0).toUpperCase() + w.slice(1)
    ).join(' ');

    // Assembler avec le slash
    return first + '/' + second;
  }

  Versions.forEach(version => {
    const option = document.createElement('option');
    option.value = version.key;
    option.textContent = version.name;
    generationSelector.appendChild(option);
  });
}

let pokemonId = null

// Génération dynamique du menu
const generationSelector = document.getElementById('generationSelector');
const shinyCheckbox = document.getElementById('shinyCheckbox');
const pokemonImage = document.getElementById('pokemonImage');
//const pokemonId = 1; // Bulbasaur

// Fonction pour trouver l'URL du sprite selon la version et le shiny
function getSpriteURL(versionKey, shiny) {

  if (versionKey === "official-artwork") {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
  }

  if (!versionKey) {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemonId}.png`;
  }

  if (versionKey.startsWith("generation-")) {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/${versionKey}/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/${versionKey}/${pokemonId}.png`;
  }
  return shiny
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/${pokemonId}.png`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemonId}.png`;
}

function updateImage() {
  console.log("Updating image...");
  const versionKey = generationSelector.value;
  shinyVerifive(shinyCheckbox, versionKey);
  pokemonImage.src = getSpriteURL(versionKey, shinyCheckbox.checked);
}

generationSelector.addEventListener('change', updateImage);
shinyCheckbox.addEventListener('change', updateImage);

function updateImageInit(dataId) {
    generationSelector.value = "official-artwork";
    shinyCheckbox.checked = false;
    pokemonId = dataId;
    updateImage();
}

function shinyVerifive(shinyCheckbox, versionKey) {
   // Désactive le bouton shiny pour certaines versions
  if (versionKey === "generation-i/red-blue" ||
      versionKey === "generation-i/yellow"
  ) {
    shinyCheckbox.disabled = true;
    shinyCheckbox.checked = false; // Optionnel : décocher si désactivé
  } else {
    shinyCheckbox.disabled = false;
  }
}