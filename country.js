// 2 variables globales à modifier dans l'écouteur window.onload
var countries = {
    "names": [], // ["Afghanistan", ...]
    "codes": {}, // {"Afghanistan":"AF", ...}
    "flags": {} // {"Afghanistan":"data:image...", ...}
};

var continents = []; // [{"Asia":["Afghanistan","Armenia",...]}, ...]


window.addEventListener("load", (event) => {
    // Q1 Extraction des noms de pays à partir du tableau HTML
    countries.names = Array.from(document.querySelectorAll("td")).map(element => element.textContent.trim()).filter(name => name.length > 0);
    console.log(countries.names);

    // Q2 Extraction des codes de pays du fichier country_codes.json
    fetch('country_codes.json', {
            method: 'GET'
        })
        .then((response) => response.json())
        .then((country_codes) => {
            console.log('Success:', country_codes);
            // Convertir l'array d'objets en un seul objet
            country_codes.forEach(item => {
                const countryName = Object.keys(item)[0];
                countries.codes[countryName] = item[countryName];
            });
            
            console.log(countries.codes);
            return countries.codes;
        })
        .catch((error) => {
            console.error('Error:', error);
        });

    // Q3 Extraction des continents de pays à partir du tableau country_continents (importé de country_continents.js) 
    // Transformer en structure groupée par continent
    const continentMap = {};
    country_continents.forEach(item => {
        if (!continentMap[item.continent]) {
            continentMap[item.continent] = [];
        }
        continentMap[item.continent].push(item.country);
    });
    
    // Convertir en tableau de la structure demandée
    Object.keys(continentMap).forEach(continent => {
        continents.push({
            [continent]: continentMap[continent]
        });
    });
    console.log(continents);

    // Q4 Extraction des drapeaux de pays à partir de la constante country_flags (importée de country_flags.js) 
    // Convertir l'array en objet
    country_flags.forEach(item => {
        countries.flags[item.country] = item.flag_base64;
    });
    console.log(countries.flags);

});



let handleSelectors = function() {
    // Q6 Gestion du menu des continents
    const selector = document.getElementById('continents');
    selector.addEventListener('change', (e) => {
        const selectedContinent = e.target.value;
        const tds = document.querySelectorAll('td');
        
        tds.forEach(td => {
            const countryName = td.id;
            let shouldShow = true;
            
            if (selectedContinent !== 'all') {
                // Chercher si le pays appartient au continent sélectionné
                shouldShow = false;
                for (let i = 0; i < country_continents.length; i++) {
                    if (country_continents[i].country === countryName && country_continents[i].continent === selectedContinent) {
                        shouldShow = true;
                        break;
                    }
                }
            }
            
            td.style.visibility = shouldShow ? 'visible' : 'hidden';
        });
    });
}();


let handleRadios = function() {
    // Q7 Gestion des boutons radio pour changer l'affichage
    const radios = document.querySelectorAll('input[name="pays"]');
    
    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const displayType = e.target.value;
            const tds = document.querySelectorAll('td');
            
            tds.forEach(td => {
                const countryName = td.id;
                
                switch(displayType) {
                    case 'noms':
                        td.textContent = countryName;
                        td.style.padding = '';
                        td.style.backgroundImage = 'none';
                        break;
                    case 'codes':
                        td.textContent = countries.codes[countryName] || 'N/A';
                        td.style.padding = '';
                        td.style.backgroundImage = 'none';
                        break;
                    case 'drapeaux':
                        const flagBase64 = countries.flags[countryName];
                        if (flagBase64) {
                            td.innerHTML = `<img class="flag" src="${flagBase64}" alt="${countryName}">`;
                            td.style.padding = '0';
                        } else {
                            td.textContent = 'N/A';
                            td.style.padding = '';
                            td.style.backgroundImage = 'none';
                        }
                        break;
                }
            });
        });
    });
}();

let handleHeader = function f() {
    let tds = document.querySelectorAll("td");
    tds.forEach(function(td) {
        td.addEventListener("click", function(e) {
            // Récupérer l'id du td, qui peut être dans e.target ou e.target.parentElement
            let country_name = e.target.id || e.target.parentElement?.id || '';
            if (country_name) {
                fetch('country_features.php', {
                        method: 'POST',
                        body: new URLSearchParams("country_name=" + country_name),
                    })
                    .then((response) => response.json())
                    .then((country) => {
                        console.log('Success:', country);
                        // Q8 Affichage des informations du pays dans le header
                        // Récupérer le header et y ajouter les informations
                        const header = document.querySelector('.header');
                        const flagBase64 = countries.flags[country_name];
                        
                        let headerContent = '';
                        if (flagBase64) {
                            headerContent += `<img src="${flagBase64}" alt="${country_name}" style="width:50px; height:50px; object-fit:cover;">`;
                        }
                        headerContent += `<div>
                            <strong>${country_name}</strong><br>
                            Life Expectancy: ${country.expectancy}<br>
                            Government: ${country.government}
                        </div>`;
                        
                        header.innerHTML = headerContent;
                        return country;
                    })
                    .catch((error) => {
                        console.error('Error:', error);
                    });
            }
        });
    });
}();
