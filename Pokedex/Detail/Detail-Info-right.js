function InitDetailInfoRight(data, FirstColor, SecondaryColor) {
  GradientBorder(FirstColor, SecondaryColor);
  DivMouvement(data);
  DivLocation(fetchPokemonResponse(data.location_area_encounters))
}

function DivMouvement(data) {
    const mouvemementDiv = document.getElementById('moves-list');
    mouvemementDiv.innerHTML = ''; // Réinitialisation

    if (data.moves && data.moves.length > 0) {
        html = '';
        data.moves.forEach(move => {
          //NameStat = ListNameStat[stat.stat.name] || stat.stat.name;
          html += `
          <span class="move-badge">${move.move.name}</span>
        `
        });
        mouvemementDiv.innerHTML = html;
    } else {
        mouvemementDiv.innerHTML = "<span class='poke-stat'>No movement available</span>";
    }
}

async function DivLocation(dataPromise) {
    const locationDiv = document.getElementById('location-list');
    locationDiv.innerHTML = ''; // Réinitialisation

    try {
        // On attend la résolution de la promesse
        const data = await dataPromise;
        
        if (Array.isArray(data) && data.length > 0) {
            let html = '';
            data.forEach(item => {
                let NameVersion = "";
                 item.version_details.forEach(versionDetail => {
                    console.log(versionDetail);
                    if (versionDetail.version.name != null) {
                        NameVersion = NameVersion + " " + versionDetail.version.name
                    }
                  });
                html += `<span class="move-badge" data-version="${NameVersion}">${item.location_area.name}</span>`;
            });
            locationDiv.innerHTML = html;
        } else {
            locationDiv.innerHTML = "<span class='poke-stat'>No Location available</span>";
        }
    } catch (error) {
        console.error("Error loading data :", error);
        locationDiv.innerHTML = "<span class='poke-stat'>Loading error</span>";
    }
}



function GradientBorder(FirstColor, SecondaryColor) {
  const borders = document.getElementsByClassName('gradient-border');
  let position = 0;
  const speed = 0.5;

  function animate() {
    position += speed;
    if (position > 80) position = 0;
    for (let i = 0; i < borders.length; i++) {
      borders[i].style.background = `linear-gradient(135deg, ${FirstColor} , ${SecondaryColor} , ${FirstColor} , ${SecondaryColor} , ${FirstColor} , ${SecondaryColor} )`;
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

document.getElementById('location-list').addEventListener('click', function(e) {
  if (e.target.classList.contains('move-badge')) {
    const version = e.target.getAttribute('data-version');
    DivDescriptLocat(version);
  }
});


async function DivDescriptMouv(promise) {
    // Attend la résolution de la promesse pour obtenir les vraies données
    const data = await promise;

    console.log(data); // Pour voir ce que contient data
    console.log(data && data.effect_entries); // Pour vérifier la présence de effect_entries

    const descriptionDiv = document.getElementById('Description-Move');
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

function DivDescriptLocat(Version) {
    const descriptionDiv = document.getElementById('Description-Locate');
    descriptionDiv.innerHTML = ''; // Réinitialisation

    ListVersion = Version.split(" ");

    html = '';
    
    for (let i = 1; i < ListVersion.length; i++) {
      if (Version) {
          html += `<p class="locate-result">${ListVersion[i]}</p>`;
      } else {
          descriptionDiv.innerHTML = "<span class='poke-stat'>Aucune version disponible</span>";
      }
    }
    descriptionDiv.innerHTML = html;
}
