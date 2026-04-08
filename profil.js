// Récupérer les informations de l'utilisateur depuis le LocalStorage
var nom_utilisateur = localStorage.getItem('nom_utilisateur');
var mdp = localStorage.getItem('mdp');
// Afficher les informations de l'utilisateur
document.getElementById('nom_utilisateur').innerHTML = nom_utilisateur;
document.getElementById('mdp').innerHTML = mdp;
// Fonction de modification
function modifier() {
  // Demander les nouvelles informations à l'utilisateur
  var nouveau_nom_utilisateur = prompt('Entrez votre nouveau nom d\'utilisateur');
  var nouveau_mdp = prompt('Entrez votre nouveau mot de passe');
  // Mettre à jour les informations dans le LocalStorage
  localStorage.setItem('nom_utilisateur', nouveau_nom_utilisateur);
  localStorage.setItem('mdp', nouveau_mdp);
  // Mettre à jour les informations affichées
  document.getElementById('nom_utilisateur').innerHTML = nouveau_nom_utilisateur;
  document.getElementById('mdp').innerHTML = nouveau_mdp;
}
// Appeler la fonction de modification lorsque le bouton est cliqué
document.getElementById('btn-modifier').addEventListener('click', modifier);
