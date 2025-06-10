function InitDetailInfoRight(data) {
  DivMouvement(data);
}

function DivMouvement(data) {
    const mouvemementDiv = document.getElementById('moves-list');
    mouvemementDiv.innerHTML = ''; // Réinitialisation

    if (data.moves && data.moves.length > 0) {
        data.moves.forEach(move => {
          //NameStat = ListNameStat[stat.stat.name] || stat.stat.name;
          mouvemementDiv.innerHTML += `
          <span class="move-badge">${move.move.name}</span>
        `
        });
    } else {
        mouvemementDiv.innerHTML = "<span class='poke-stat'>Aucune statistique disponible</span>";
    }
}

 window.onload = function() {
  const borders = document.getElementsByClassName('gradient-border');
  let position = 0;
  const speed = 0.5;

  function animate() {
    position += speed;
    if (position > 80) position = 0;
    for (let i = 0; i < borders.length; i++) {
      borders[i].style.background = `linear-gradient(135deg, #7AC74C , #A33EA1 , #7AC74C , #A33EA1 , #7AC74C , #A33EA1 )`;
      borders[i].style.backgroundSize = '300% 300%';
      borders[i].style.backgroundPosition = `${position}% 300%`;
    }
    requestAnimationFrame(animate);
  }

  animate();
};

document.getElementById('moves-list').addEventListener('click', function(e) {
  if (e.target.classList.contains('move-badge')) {
    DivDescriptMouv(fetchPokemonResponse("https://pokeapi.co/api/v2/move/" + e.target.textContent));
  }
});

async function DivDescriptMouv(promise) {
    // Attend la résolution de la promesse pour obtenir les vraies données
    const data = await promise;

    console.log(data); // Pour voir ce que contient data
    console.log(data && data.effect_entries); // Pour vérifier la présence de effect_entries

    const descriptionDiv = document.getElementById('Description');
    descriptionDiv.innerHTML = ''; // Réinitialisation

    if (data.effect_entries && data.effect_entries.length > 0) {
        let html = '';
        data.effect_entries.forEach(effectEntry => {
            html += `<p>${effectEntry.effect}</p>`;
        });
        descriptionDiv.innerHTML = html;
    } else {
        descriptionDiv.innerHTML = "<span class='poke-stat'>Aucune description disponible</span>";
    }
}



data.abilities.forEach(ability => {
            console.log(ability);
            const abilityName = ability.ability.name;
            if (ability.is_hidden) {
                 abilitiesDiv.innerHTML += `<span class="poke-ability hidden">${abilityName} (cachée)</span>`;
            } else {
                 abilitiesDiv.innerHTML += `<span class="poke-ability">${abilityName}</span>`;
            }
        });