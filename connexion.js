// Récupérer les champs du formulaire
var nom_utilisateur = document.getElementById('nom_utilisateur').value;
// ...
// Stocker les informations de l'utilisateur dans le LocalStorage
localStorage.setItem('nom_utilisateur', nom_utilisateur);
