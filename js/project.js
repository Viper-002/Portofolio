

// for (const project of data.projecten) {
//     if (project.status === "actief") {
//         console.log(apparaat.naam);
//     }
// }


const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");
fetch("json/projecten.json")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        melding.textContent = "";
        const huidigproject = document.body.dataset.huidigProject;
        for (const project of data.projecten) {
            if (project.naam === huidigproject) {
                continue;
            }
            const kaartje = sjabloon.content.cloneNode(true);
            kaartje.querySelector('[data-veld="naam"]').textContent = project.naam;
            kaartje.querySelector('[data-veld="beschrijving"]').textContent = project.beschrijving;
            kaartje.querySelector('[data-veld="type"]').textContent = project.type;
            kaartje.querySelector('[data-veld="merk"]').textContent = project.merk;
            kaartje.querySelector('[data-veld="status"]').textContent = project.status;
            kaartje.querySelector('[data-veld="locatie"]').textContent = project.locatie;
            // kaartje.querySelector('[data-veld="locatie"]').textContent = "gebouw " + project.locatie.gebouw + ", " + project.locatie.lokaal;
            lijst.append(kaartje);
        }
    })
    .catch(fout => {
        melding.textContent = "De apparaten konden niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
