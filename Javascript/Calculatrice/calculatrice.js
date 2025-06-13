document.addEventListener("DOMContentLoaded", () => {
    // Sélection des éléments
    const touches = [...document.querySelectorAll(".bouton")];
    const ecran = document.querySelector(".ecran");
    const historiqueContent = document.querySelector(".historique-content");
    const pokemonBtns = document.querySelectorAll(".pokemon-btn");
    const pokemonResult = document.querySelector('#pokemon-result');
    const pokemonInputs = document.querySelectorAll('.pokemon-calc input');
    const pokemonBtn = document.querySelector('.pokemon-btn');
    const quickCalcButtons = document.querySelectorAll('.quick-calc-btn');
    const quickCalcInputs = document.querySelector('.quick-calc-inputs');
    const resultatQuick = document.querySelector('#resultat-quick');

    if (!touches.length || !ecran) {
        console.error("Les éléments de la calculatrice ne sont pas trouvés. Vérifie la structure HTML.");
        return;
    }

    let expression = "";
    let historique = [];

    function ajouterHistorique(calcul, resultat) {
        const calculElement = document.createElement("div");
        calculElement.className = "historique-item";
        calculElement.style.padding = "10px";
        calculElement.style.marginBottom = "10px";
        calculElement.style.backgroundColor = "#fff";
        calculElement.style.borderRadius = "8px";
        calculElement.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";

        const calculText = document.createElement("p");
        calculText.className = "calcul";
        calculText.style.margin = "0";
        calculText.style.fontSize = "1.1rem";
        calculText.style.color = "#666";
        calculText.textContent = calcul;

        const resultatText = document.createElement("p");
        resultatText.className = "resultat";
        resultatText.style.margin = "5px 0 0 0";
        resultatText.style.fontSize = "1.3rem";
        resultatText.style.color = "#1976d2";
        resultatText.style.fontWeight = "bold";
        resultatText.textContent = `= ${resultat}`;

        calculElement.appendChild(calculText);
        calculElement.appendChild(resultatText);
        historiqueContent.insertBefore(calculElement, historiqueContent.firstChild);

        while (historiqueContent.children.length > 10) {
            historiqueContent.removeChild(historiqueContent.lastChild);
        }

        historique.unshift({ calcul, resultat });
        if (historique.length > 10) {
            historique.pop();
        }
    }

    function verifierDivisionParZero(expr) {
        const regex = /[\/÷]\s*0(?![0-9])/;
        return regex.test(expr);
    }

    touches.forEach((touche) => {
        touche.addEventListener("click", () => {
            const valeur = touche.textContent.toLowerCase();

            if (valeur === "c") {
                expression = "";
                ecran.textContent = "0";
            } else if (valeur === "=") {
                try {
                    if (verifierDivisionParZero(expression)) {
                        throw new Error("impossible");
                    }

                    const expressionEval = expression.replace(/×/g, '*').replace(/÷/g, '/');
                    const resultat = eval(expressionEval);

                    if (!isFinite(resultat)) {
                        throw new Error("Résultat invalide");
                    }

                    const resultatFormate = Number.isInteger(resultat) ? resultat : parseFloat(resultat.toFixed(4));

                    ecran.textContent = resultatFormate;
                    ajouterHistorique(expression, resultatFormate);
                    expression = resultatFormate.toString();
                } catch (error) {
                    ecran.textContent = error.message === "impossible" ? "Division par zéro impossible" : "Erreur";
                    expression = "";
                }
            } else {
                expression += valeur;
                ecran.textContent = expression;
            }
        });
    });

    // Gestion des calculs Pokémon
    pokemonBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const parent = btn.closest(".pokemon-calc");
            const inputs = parent.querySelectorAll("input");
            const resultatSpan = parent.querySelector("span");

            if (parent.querySelector("h3").textContent === "Calcul de Dégâts") {
                const attaque = parseFloat(inputs[0].value) || 0;
                const defense = parseFloat(inputs[1].value) || 0;
                const puissance = parseFloat(inputs[2].value) || 0;

                const degats = Math.floor((((2 * 50 / 5 + 2) * attaque * puissance / defense) / 50 + 2) * 0.85);
                resultatSpan.textContent = degats;
                ajouterHistorique(`Dégâts: ${attaque} × ${puissance} / ${defense}`, degats);
            } else if (parent.querySelector("h3").textContent === "Calcul de Stats") {
                const niveau = parseFloat(inputs[0].value) || 0;
                const base = parseFloat(inputs[1].value) || 0;
                const ev = parseFloat(inputs[2].value) || 0;
                const iv = parseFloat(inputs[3].value) || 0;

                const stat = Math.floor(((2 * base + iv + ev / 4) * niveau / 100) + 5);
                resultatSpan.textContent = stat;
                ajouterHistorique(`Stat: Niv.${niveau} Base${base} EV${ev} IV${iv}`, stat);
            }
        });
    });

    let currentQuickCalc = null;

    document.querySelectorAll('.calc-inputs').forEach(input => {
        input.style.display = 'none';
    });

    quickCalcButtons.forEach(button => {
        button.addEventListener('click', () => {
            quickCalcButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            currentQuickCalc = button.dataset.calc;

            document.querySelectorAll('.calc-inputs').forEach(input => {
                input.style.display = 'none';
            });

            document.querySelector(`#${currentQuickCalc}-inputs`).style.display = 'block';

            const quickCalcSubmit = document.querySelector('#quick-calc-submit');
            quickCalcSubmit.textContent = `Calculer ${button.textContent}`;
        });
    });

    document.querySelector('#quick-calc-submit').addEventListener('click', () => {
        let result;

        switch (currentQuickCalc) {
            case 'capture':
                const pvActuels = parseFloat(document.querySelector('#pv-actuels').value);
                const pvMax = parseFloat(document.querySelector('#pv-max').value);
                const tauxCapture = parseFloat(document.querySelector('#taux-capture').value);
                const modifBall = parseFloat(document.querySelector('#modif-ball').value);
                const etatPokemon = parseFloat(document.querySelector('#etat-pokemon').value);

                if (isNaN(pvActuels) || isNaN(pvMax) || isNaN(tauxCapture) || isNaN(modifBall) || pvMax === 0) {
                    resultatQuick.textContent = 'Veuillez entrer des valeurs valides';
                    return;
                }

                const a = ((3 * pvMax - 2 * pvActuels) * tauxCapture * modifBall) / (3 * pvMax);
                const b = 65536 / Math.sqrt(Math.sqrt(255 / a));
                const captureRate = Math.min(255, Math.floor(b * etatPokemon));
                result = `Chance de capture: ${(captureRate / 255 * 100).toFixed(2)}%`;
                break;

            case 'exp':
                const niveauPokemon = parseFloat(document.querySelector('#niveau-pokemon').value);
                const niveauBattu = parseFloat(document.querySelector('#niveau-battu').value);
                const typePokemon = parseFloat(document.querySelector('#type-pokemon').value);

                if (isNaN(niveauPokemon) || isNaN(niveauBattu)) {
                    resultatQuick.textContent = 'Veuillez entrer des valeurs valides';
                    return;
                }

                const baseExp = 100;
                const expGain = Math.floor((baseExp * niveauBattu * typePokemon) / 7);
                result = `Gain d'expérience: ${expGain}`;
                break;

            case 'ev':
                const evBase = parseFloat(document.querySelector('#ev-base').value);
                const pokerus = parseFloat(document.querySelector('#pokerus').value);
                const powerItem = parseFloat(document.querySelector('#power-item').value);

                if (isNaN(evBase)) {
                    resultatQuick.textContent = 'Veuillez entrer des valeurs valides';
                    return;
                }

                const evGain = Math.floor(evBase * pokerus * powerItem);
                result = `Gain d'EV: ${evGain}`;
                break;

            case 'shiny':
                const methodeShiny = parseFloat(document.querySelector('#methode-shiny').value);
                const nbRencontres = parseFloat(document.querySelector('#nb-rencontres').value);

                if (isNaN(nbRencontres)) {
                    resultatQuick.textContent = 'Veuillez entrer des valeurs valides';
                    return;
                }

                const probaShiny = 1 - Math.pow((methodeShiny - 1) / methodeShiny, nbRencontres);
                result = `Probabilité d'avoir trouvé un Shiny après ${nbRencontres} rencontres: ${(probaShiny * 100).toFixed(2)}%`;
                break;

            default:
                result = 'Sélectionnez un type de calcul';
        }

        resultatQuick.textContent = result;
        ajouterHistorique(`Pokémon ${currentQuickCalc}: ${result}`, '');
    });

    pokemonBtn.addEventListener('click', calculatePokemon);

    ecran.textContent = "0";
    quickCalcInputs.style.display = 'none';
}); 