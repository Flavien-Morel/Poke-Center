//List Option Version Sprite
function Version(versions) {
  const Versions = [];

  //Recup Version/Link Sprite
  for (const genKey in versions) {
    const gen = versions[genKey];
    for (const versionKey in gen) {
      if (gen[versionKey].front_default !== null) {
        Versions.push({ name: formatPokemonTitle(versionKey), key: gen[versionKey].front_default.replace(/\/$/, '').split('/').slice(-3, -1).join('/') });
      }
    }
  }

  //Version Complement
  Versions.push(
    { name: "Let's Go Pikachu/Eevee", key: "other/official-artwork" },
    { name: "Sword/Shield", key: "other/official-artwork" },
    { name: "Brilliant Diamond/Shining Pearl", key: "other/official-artwork" },
    { name: "Scarlet/Violet", key: "other/official-artwork" },
    { name: "Official-artwork", key: "official-artwork" }
  );

  //Format Name Version
 function formatPokemonTitle(str) {
    if (!str.includes('-')) {
      // No dash: capitalize the first letter
      return str.charAt(0).toUpperCase() + str.slice(1);
    }
    // Split on dashes
    const parts = str.split('-');
    const mid = Math.floor(parts.length / 2);

    // First half
    const first = parts.slice(0, mid).map(
      w => w.charAt(0).toUpperCase() + w.slice(1)
    ).join(' ');

    // Second half
    const second = parts.slice(mid).map(
      w => w.charAt(0).toUpperCase() + w.slice(1)
    ).join(' ');

    // Combine with a slash
    return first + '/' + second;
  }

  //View Version Option List
  Versions.forEach(version => {
    const option = document.createElement('option');
    option.value = version.key;
    option.textContent = version.name;
    generationSelector.appendChild(option);
  });
}

let pokemonId = null

// Generate Menu Dynamque
const generationSelector = document.getElementById('generationSelector');
const shinyCheckbox = document.getElementById('shinyCheckbox');
const pokemonImage = document.getElementById('pokemonImage');

//Recup url Sprite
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

//Management Sprite Choice
function updateImage() {
  const versionKey = generationSelector.value;
  shinyVerifive(shinyCheckbox, versionKey);
  pokemonImage.src = getSpriteURL(versionKey, shinyCheckbox.checked);
}

//Detect Choice Version
generationSelector.addEventListener('change', updateImage);
shinyCheckbox.addEventListener('change', updateImage);

//Init Sprite
function updateImageInit(dataId) {
    generationSelector.value = "official-artwork";
    shinyCheckbox.checked = false;
    pokemonId = dataId;
    updateImage();
}

//Deactivating Buttom Shiny
function shinyVerifive(shinyCheckbox, versionKey) {
  if (versionKey === "generation-i/red-blue" ||
      versionKey === "generation-i/yellow"
  ) {
    shinyCheckbox.disabled = true;
    shinyCheckbox.checked = false;
  } else {
    shinyCheckbox.disabled = false;
  }
}