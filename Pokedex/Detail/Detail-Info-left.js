function ViewPokemonDetails(data) {
  // Initialisation
  Version(data.sprites.versions);

  updateImageInit(data.id);
  


  const { FirstColor, SecondaryColor } = TypeColors(data);

  // Ajoute le style inline pour le background dynamique
  const LeftPanel = document.getElementById('backround-left-panel');
  // Vérifie si LeftPanel existe avant d'appliquer le style
  LeftPanel.style.background = `linear-gradient(135deg, ${FirstColor} 20%, ${SecondaryColor})`;

  // Nom du Pokémon
  document.getElementById('pokemon-name').textContent = data.name;
  document.getElementById('pokemon-id').textContent = "#" + data.id;

  DivInfo(data); 
  DivCries(data);

  DivAbilities(data);
  DivStats(data);

  InitDetailInfoRight(data, FirstColor, SecondaryColor);
}

async function DivInfo(data) {
  const statsDiv = document.getElementById('pokemon-info');
  statsDiv.innerHTML = ''; // Réinitialisation

  try {
    // Récupération asynchrone des espèces
    const LinkEvolution = await fetchPokemonResponse(data.species.url);
    const species = await ListSpecies(fetchPokemonResponse(LinkEvolution.evolution_chain.url));
    let speciesNumber = 3;

    for (let i = 0; i < species.length; i++) {
      if (data.name === species[i]) {
        speciesNumber = i + 1; // Formatage avec des zéros
      }
      console.log(speciesNumber);
    }

    console.log(species);

    // Génération du HTML après résolution de la promesse
    statsDiv.innerHTML = `
      <li><strong>Taille:</strong> ${data.height} dm</li>
      <li><strong>XP Base:</strong> ${data.base_experience}</li>
      <li><strong>Prochaine évolution:</strong> ${species[speciesNumber] != species[species.length] ? `<a href="detail.html?name=${species[speciesNumber]}">${species[speciesNumber]}</a>` : "Dernier Evolution"}</li>
      <li><strong>Poids:</strong> ${data.weight} kg</li>
    `;
  } catch (error) {
    console.error("Erreur dans DivInfo:", error);
    statsDiv.innerHTML = "<li>Informations non disponibles</li>";
  }
}

function ListSpecies(responsePromise) {
  return responsePromise
    .then(data => {
      if (!data?.chain) throw new Error("Chaîne d'évolution introuvable");
      
      const speciesNames = [];
      
      const traverse = (chain) => {
        if (!chain?.species?.name) return;
        speciesNames.push(chain.species.name);
        chain.evolves_to?.forEach(traverse);
      };
      
      traverse(data.chain);
      return speciesNames;
    })
    .catch(error => {
      console.error("Erreur :", error);
      throw error;
    });
}


function DivCries(data) {
  const cries = document.getElementById('pokemon-cries');
  cries.innerHTML = ''; // Réinitialiser le contenu

  cries.innerHTML = `
      <audio controls src="${data.cries.latest}"></audio>
      ${data.cries.legacy != null ? `<audio controls src="${data.cries.legacy}"></audio>` : ''}
    `;
}

function DivAbilities(data) {
    const abilitiesDiv = document.getElementById('pokemon-abilities');
    abilitiesDiv.innerHTML = ''; // Réinitialisation

    if (data.abilities && data.abilities.length > 0) {
        data.abilities.forEach(ability => {
            console.log(ability);
            const abilityName = ability.ability.name;
            if (ability.is_hidden) {
                 abilitiesDiv.innerHTML += `<span class="poke-ability hidden">${abilityName} (cachée)</span>`;
            } else {
                 abilitiesDiv.innerHTML += `<span class="poke-ability">${abilityName}</span>`;
            }
        });
    } else {
        abilitiesDiv.innerHTML = "<span class='poke-ability'>Aucune capacité disponible</span>";
    }
}

const ListNameStat = {
  "hp": "PV",
  "attack": "ATK",
  "defense": "DEF",
  "special-attack": "SpA",
  "special-defense": "SpD",
  "speed": "VIT"
};

function DivStats(data) {
    const statsDiv = document.getElementById('pokemon-stats');
    statsDiv.innerHTML = ''; // Réinitialisation

    if (data.stats && data.stats.length > 0) {
        data.stats.forEach(stat => {
          NameStat = ListNameStat[stat.stat.name] || stat.stat.name;
          statsDiv.innerHTML += `
          <div class="poke-stat-row">
            <span class="poke-stat-label">${NameStat}</span>
            <span class="poke-stat-bar-bg"><span class="poke-stat-bar" style="background:var(--stat-${NameStat});width:${stat.base_stat / 255 * 100}%"></span></span>
            <span class="poke-stat-value">${stat.base_stat}</span>
          </div>
        `
        });
    } else {
        statsDiv.innerHTML = "<span class='poke-stat'>Aucune statistique disponible</span>";
    }
    
  document.querySelectorAll('.poke-stat-bar').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.width = width;
    }, 200);
  });
}