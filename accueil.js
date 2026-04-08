// Récupérer le nom d'utilisateur depuis le LocalStorage
var nom_utilisateur = localStorage.getItem('nom_utilisateur');
// Afficher un message de bienvenue
document.getElementById('bienvenue').innerHTML = 'Bonjour ' + nom_utilisateur + '!';
// Fonction de déconnexion
function deconnexion() {
  // Supprimer les informations de l'utilisateur du LocalStorage
  localStorage.removeItem('nom_utilisateur');
  localStorage.removeItem('mdp');
  // Rediriger vers la page de connexion
  window.location.href = 'connexion.html';
}
// Appeler la fonction de déconnexion lorsque le bouton est cliqué
document.getElementById('btn-deconnexion').addEventListener('click', deconnexion);