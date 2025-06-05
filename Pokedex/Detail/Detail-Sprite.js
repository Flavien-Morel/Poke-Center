// Liste des versions de génération pour Bulbasaur
const versions = [
  { name: "Red/Blue", key: "red-blue" },
  { name: "Yellow", key: "yellow" },
  { name: "Silver", key: "silver" },
  { name: "Gold", key: "gold" },
  { name: "Crystal", key: "crystal" },
  { name: "Ruby/Sapphire", key: "ruby-sapphire" },
  { name: "FireRed/LeafGreen", key: "firered-leafgreen" },
  { name: "Emerald", key: "emerald" },
  { name: "Diamond/Pearl", key: "diamond-pearl" },
  { name: "Platinum", key: "platinum" },
  { name: "HeartGold/SoulSilver", key: "heartgold-soulsilver" },
  { name: "Black/White", key: "black-white" },
  { name: "X/Y", key: "x-y" },
  { name: "Omega Ruby/Alpha Sapphire", key: "omega-ruby-alpha-sapphire" },
  { name: "Ultra Sun/Ultra Moon", key: "ultra-sun-ultra-moon" },
  { name: "Let's Go Pikachu/Eevee", key: "lets-go-pikachu-lets-go-eevee" },
  { name: "Sword/Shield", key: "sword-shield" },
  { name: "Brilliant Diamond/Shining Pearl", key: "brilliant-diamond-and-shining-pearl" },
  { name: "Scarlet/Violet", key: "scarlet-violet" },
  { name: "Official-artwork", key: "official-artwork" }
];

let pokemonId = null

// Génération dynamique du menu
const generationSelector = document.getElementById('generationSelector');
const shinyCheckbox = document.getElementById('shinyCheckbox');
const pokemonImage = document.getElementById('pokemonImage');
//const pokemonId = 1; // Bulbasaur

versions.forEach(version => {
  const option = document.createElement('option');
  option.value = version.key;
  option.textContent = version.name;
  generationSelector.appendChild(option);
});

// Fonction pour trouver l'URL du sprite selon la version et le shiny
function getSpriteURL(versionKey, shiny) {
  if (versionKey === "official-artwork") {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`;
  }
  const genMap = {
    "red-blue": "generation-i/red-blue",
    "yellow": "generation-i/yellow",
    "gold": "generation-ii/gold",
    "silver": "generation-ii/silver",
    "crystal": "generation-ii/crystal",
    "ruby-sapphire": "generation-iii/ruby-sapphire",
    "emerald": "generation-iii/emerald",
    "firered-leafgreen": "generation-iii/firered-leafgreen",
    "diamond-pearl": "generation-iv/diamond-pearl",
    "platinum": "generation-iv/platinum",
    "heartgold-soulsilver": "generation-iv/heartgold-soulsilver",
    "black-white": "generation-v/black-white",
    "x-y": "generation-vi/x-y",
    "omega-ruby-alpha-sapphire": "generation-vi/omegaruby-alphasapphire",
    "ultra-sun-ultra-moon": "generation-vii/ultra-sun-ultra-moon",
    "lets-go-pikachu-lets-go-eevee": "other/official-artwork",
    "sword-shield": "other/official-artwork",
    "brilliant-diamond-and-shining-pearl": "other/official-artwork",
    "scarlet-violet": "other/official-artwork",
    "official-artwork": "other/official-artwork"
  };
  const genPath = genMap[versionKey];
  if (!genPath) {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemonId}.png`;
  }
  if (genPath.startsWith("generation-")) {
    return shiny
      ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/${genPath}/shiny/${pokemonId}.png`
      : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/${genPath}/${pokemonId}.png`;
  }
  return shiny
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/shiny/${pokemonId}.png`
    : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${pokemonId}.png`;
}

function updateImage() {
  console.log("Updating image...");
  const versionKey = generationSelector.value;
  const shiny = shinyCheckbox.checked;
  pokemonImage.src = getSpriteURL(versionKey, shiny);
}

generationSelector.addEventListener('change', updateImage);
shinyCheckbox.addEventListener('change', updateImage);

function updateImageInit(dataId) {
    generationSelector.value = "official-artwork";
    shinyCheckbox.checked = false;
    pokemonId = dataId;
    updateImage();
}