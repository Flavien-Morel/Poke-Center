document.addEventListener("DOMContentLoaded", () => {
    // Sélection des éléments
    const touches = [...document.querySelectorAll(".bouton")];
    const ecran = document.querySelector(".ecran");
    const historiqueContent = document.querySelector(".historique-content");
    const pokemonBtns = document.querySelectorAll(".pokemon-btn");

    // Vérifie si les éléments sont bien sélectionnés
    if (!touches.length || !ecran) {
        console.error("Les éléments de la calculatrice ne sont pas trouvés. Vérifie la structure HTML.");
        return;
    }

    // Variables pour stocker l'expression et le résultat
    let expression = "";
    let historique = [];

    // Fonction pour ajouter un calcul à l'historique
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

        // Limiter l'historique à 10 calculs
        if (historiqueContent.children.length > 10) {
            historiqueContent.removeChild(historiqueContent.lastChild);
        }

        // Sauvegarder dans le tableau historique
        historique.unshift({ calcul, resultat });
    }

    // Ajout des événements sur chaque bouton de la calculatrice
    touches.forEach((touche) => {
        touche.addEventListener("click", () => {
            const valeur = touche.textContent;

            if (valeur === "c") {
                // Réinitialiser l'écran
                expression = "";
                ecran.textContent = "";
            } else if (valeur === "=") {
                // Calculer le résultat
                try {
                    // Remplacer les symboles pour l'évaluation
                    const expressionEval = expression.replace(/×/g, '*').replace(/÷/g, '/');
                    const resultat = eval(expressionEval);

                    // Formater le résultat (limiter les décimales si nécessaire)
                    const resultatFormate = Number.isInteger(resultat) ? resultat : parseFloat(resultat.toFixed(4));

                    ecran.textContent = resultatFormate;
                    ajouterHistorique(expression, resultatFormate);
                    expression = resultatFormate.toString();
                } catch (error) {
                    ecran.textContent = "Erreur";
                    expression = "";
                }
            } else {
                // Ajouter la valeur à l'expression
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
                // Calcul des dégâts
                const attaque = parseFloat(inputs[0].value) || 0;
                const defense = parseFloat(inputs[1].value) || 0;
                const puissance = parseFloat(inputs[2].value) || 0;

                const degats = Math.floor((((2 * 50 / 5 + 2) * attaque * puissance / defense) / 50 + 2) * 0.85);
                resultatSpan.textContent = degats;

                // Ajouter à l'historique
                ajouterHistorique(`Dégâts: ${attaque} × ${puissance} / ${defense}`, degats);
            } else {
                // Calcul des stats
                const niveau = parseFloat(inputs[0].value) || 0;
                const base = parseFloat(inputs[1].value) || 0;
                const ev = parseFloat(inputs[2].value) || 0;
                const iv = parseFloat(inputs[3].value) || 0;

                const stat = Math.floor(((2 * base + iv + ev / 4) * niveau / 100) + 5);
                resultatSpan.textContent = stat;

                // Ajouter à l'historique
                ajouterHistorique(`Stat: Niv.${niveau} Base${base} EV${ev} IV${iv}`, stat);
            }
        });
    });
}); 