const inputValue = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const resetBtn = document.getElementById("search-reset")
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const weights = document.getElementById("weight");
const heights = document.getElementById("height");
const typess = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");
const AllvalidCreatures = "https://rpg-creature-api.freecodecamp.rocks/api/creatures";
const creaturePyrolynx = "https://rpg-creature-api.freecodecamp.rocks/api/creature";

const creature = () => {
    // fetching all id and names data which is array contain objects
    fetch(AllvalidCreatures)
        .then((res) => res.json())
        .then((data) => {
            //  Object Destructuring some what advance
            const creatureNames = data.map(({name}) => name);
            const creatureIds = data.map(({id}) => id);
            if (!creatureNames.includes(inputValue.value.trim()) && !creatureIds.includes(Number(inputValue.value.trim()))) {
                alert("Creature not found")
            } else {
                for (let i = 0; i < creatureNames.length; i++) {
                    if (inputValue.value.trim() === creatureNames[i] || Number(inputValue.value.trim()) === creatureIds[i]) {
                        creatureName.textContent = creatureNames[i].toUpperCase();
                        creatureId.textContent = creatureIds[i];
                        // getting the creature id or name to fetch further
                        const dataType = Number(inputValue.value.trim()) === creatureIds[i] ? creatureIds[i] : creatureNames[i]
                        fetch(`${creaturePyrolynx}/${dataType}`)
                            .then((res1) => res1.json())
                            .then((data1) => {
                                // object distruction 
                                const {
                                    weight,
                                    height,
                                    stats,
                                    types
                                } = data1;
                                weights.textContent = weight;
                                heights.textContent = height;
                                if (types.length < 2) {
                                    typess.innerHTML = `<div>${types[0].name.toUpperCase()}</div>`
                                } else {
                                    typess.innerHTML = `<div>${types[0].name.toUpperCase()}</div> <div>${types[1].name.toUpperCase()}</div>`;
                                }

                                hp.textContent = stats[0].base_stat;
                                attack.textContent = stats[1].base_stat;
                                defense.textContent = stats[2].base_stat;
                                specialAttack.textContent = stats[3].base_stat;
                                specialDefense.textContent = stats[4].base_stat;
                                speed.textContent = stats[5].base_stat;

                            })

                    }

                }
            };
        })
        .catch((err) => {
            alert(err.message)
        })

};


// search button 
searchBtn.addEventListener('click', () => {
    creature();
});

// reset button 
resetBtn.addEventListener('click', () => {
    // clear the fethed data value
    creatureName.textContent = "";
    creatureId.textContent = "";
    weights.textContent = "";
    heights.textContent = "";
    typess.textContent = "";

    hp.textContent = "";
    attack.textContent = "";
    defense.textContent = "";
    specialAttack.textContent = "";
    specialDefense.textContent = "";
    speed.textContent = "";
})