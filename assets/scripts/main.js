//     Le calcul de l'IMC doit être basé sur la formule IMC = poids / (taille * taille).
//     Le résultat de l'IMC doit être affiché sur l'interface utilisateur.

// Interprétation de l'IMC :

//     Afficher une interprétation de l'IMC, indiquant si l'utilisateur est en sous-poids, poids normal, surpoids, obèse, etc.

// Validation des Entrées :

//     Les champs de saisie pour le poids et la taille doivent être numériques et ne pas permettre de valeurs négatives.
//     Fournir un message d'erreur si les entrées ne sont pas valides.


const form = document.getElementById("form")
let result = 0
let messIMC = ""
const btnUpdate = document.getElementById("btn-update")



function calculIMC(poids, taille) {
    result = poids / (taille * taille)

    if (result < 18.5) {
        messIMC = " il indique que vous êtes en dessous de la norme";

    } else if (result <= 24.9) {
        messIMC = " il indique que vous êtes dans la norme";

    } else if (result < 29.9) {
        messIMC = " il indique que vous êtes en surpoids"

    } else {
        messIMC = "il indique que vous êtes en état d'obésité";

    }
    return result
}

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const inputOne = parseFloat(document.getElementById("input-one").value);
    const inputTwo = parseFloat(document.getElementById("input-two").value);
    const showDiv = document.createElement("div")
    result = calculIMC(inputOne, inputTwo)
  
    document.querySelector("#info").appendChild(showDiv)    //  Ne pas appendChil un élément sur le body, le faire sur un élément précis        
    showDiv.classList.add("show-div")
    showDiv.textContent = `Votre IMC est de ${result.toFixed(2)},   ${messIMC}`
   
     if (isNaN(inputOne) || isNaN(inputTwo)) {
        showDiv.textContent = "Veuillez saisir des chiffres pour le poids et la taille "
    } else if (inputOne < 0 && inputTwo < 0) {
        showDiv.textContent = "Votre poids et ou votre taille ne pas être une valeure négative "
    }

})

btnUpdate.addEventListener("click", () => {
   form.reset()
   document.querySelector("#info").innerHTML = ""
//    .reset() sert à actualiser les valeurs du formulaire, pour vider la section avec l'id #info

})
