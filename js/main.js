/* ═══════════════════════════════════════════════
   BIBLIOTHÈQUE ISCOM — main.js
   Version corrigée et optimisée pour ISCOM Burkina
═══════════════════════════════════════════════ */

'use strict';

/* ── Données ── */
let baseUtilisateurs = {};
let utilisateurConnecte = null;
let panier = [];

const listeLivres = [
  { id: 1,  titre: "HTML & CSS",                      categorie: "Web",       prix: 3000,  stock: 10, icone: "fas fa-code",         couleur: "linear-gradient(145deg,#1a5276,#154360)", favori: false },
  { id: 2,  titre: "JavaScript",                      categorie: "Web",       prix: 3500,  stock: 8,  icone: "fab fa-js-square",    couleur: "linear-gradient(145deg,#744210,#92400e)", favori: false },
  { id: 3,  titre: "React",                           categorie: "Web",       prix: 4500,  stock: 5,  icone: "fab fa-react",        couleur: "linear-gradient(145deg,#1a5276,#0d3349)", favori: false },
  { id: 4,  titre: "Node.js",                         categorie: "Web",       prix: 5000,  stock: 7,  icone: "fab fa-node-js",      couleur: "linear-gradient(145deg,#2e5e45,#1b3a2d)", favori: false },
  { id: 5,  titre: "Reverend Of Insanity",            categorie: "Fiction",   prix: 2000,  stock: 15, icone: "fas fa-feather",      couleur: "linear-gradient(145deg,#553c9a,#3c2e6b)", favori: false },
  { id: 6,  titre: "Rich Dad / Poor Dad",             categorie: "Personnel", prix: 2500,  stock: 12, icone: "fas fa-coins",        couleur: "linear-gradient(145deg,#744210,#92400e)", favori: false },
  { id: 7,  titre: "Pursuit Of Truth",                categorie: "Personnel", prix: 2800,  stock: 9,  icone: "fas fa-brain",        couleur: "linear-gradient(145deg,#1a5276,#154360)", favori: false },
  { id: 8,  titre: "Pour La Science",                 categorie: "Science",   prix: 4000,  stock: 6,  icone: "fas fa-flask",        couleur: "linear-gradient(145deg,#4a5568,#2d3748)", favori: false },
  { id: 9,  titre: "Pratique Du Journalisme",         categorie: "Journal",   prix: 4000,  stock: 7,  icone: "fas fa-newspaper",    couleur: "linear-gradient(145deg,#6b2d8b,#4a1a60)", favori: false },
  { id: 10, titre: "Journalisme Et Communication",    categorie: "Journal",   prix: 7000,  stock: 6,  icone: "fas fa-satellite-dish", couleur: "linear-gradient(145deg,#1a3a2a,#0d2318)", favori: false },
  { id: 11, titre: "Initiation À La Rédaction Web",  categorie: "Journal",   prix: 4000,  stock: 9,  icone: "fas fa-pen-nib",      couleur: "linear-gradient(145deg,#2e5e45,#1b3a2d)", favori: false },
  { id: 12, titre: "Le Journalisme Numérique",        categorie: "Journal",   prix: 2500,  stock: 4,  icone: "fas fa-wifi",         couleur: "linear-gradient(145deg,#553c9a,#3c2e6b)", favori: false },
  { id: 13, titre: "Les Jardins d'Éternité",          categorie: "Roman",     prix: 3200,  stock: 8,  icone: "fas fa-book",         couleur: "linear-gradient(145deg,#2e5e45,#1b3a2d)", favori: false },
  { id: 14, titre: "Physique du Cosmos",              categorie: "Science",   prix: 4200,  stock: 5,  icone: "fas fa-atom",         couleur: "linear-gradient(145deg,#4a5568,#2d3748)", favori: false },
  { id: 15, titre: "L'Afrique des Royaumes",          categorie: "Histoire",  prix: 3800,  stock: 6,  icone: "fas fa-scroll",       couleur: "linear-gradient(145deg,#744210,#92400e)", favori: false },
  { id: 16, titre: "Masques et Symboles",             categorie: "Art",       prix: 5500,  stock: 3,  icone: "fas fa-palette",      couleur: "linear-gradient(145deg,#6b2d8b,#4a1a60)", favori: false },
];

/* ── Style Toast ── */
const styleToast = document.createElement('style');
styleToast.textContent = `
  .toast {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #2e7d32;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 1000;
    animation: fadeInOut 3s ease-in-out;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    font-family: Arial, sans-serif;
  }
  .toast.erreur { background: #d32f2f; }
  .toast.info { background: #1976d2; }
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translateY(20px); }
    15% { opacity: 1; transform: translateY(0); }
    85% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(20px); }
  }
`;
document.head.appendChild(styleToast);

/* ── Persistance localStorage ── */
function chargerStorage() {
  try {
    const u = localStorage.getItem('iscom_utilisateurs');
    if (u) baseUtilisateurs = JSON.parse(u);
    const p = localStorage.getItem('iscom_panier');
    if (p) panier = JSON.parse(p);
    const c = localStorage.getItem('iscom_connecte');
    if (c) {
      utilisateurConnecte = JSON.parse(c);
      if (utilisateurConnecte && baseUtilisateurs[utilisateurConnecte.email]) {
        utilisateurConnecte = baseUtilisateurs[utilisateurConnecte.email];
      }
    }
  } catch(e) { console.error('Storage error', e); }
}
chargerStorage();

function sauvegarderPanier() { localStorage.setItem('iscom_panier', JSON.stringify(panier)); }
function sauvegarderUtilisateurs() { localStorage.setItem('iscom_utilisateurs', JSON.stringify(baseUtilisateurs)); }

/* ── Toast notifications ── */
function afficherToast(message, type = 'succes') {
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'erreur' ? 'erreur' : type === 'info' ? 'info' : ''}`;
  toast.innerHTML = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity .3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ── Gestion favoris ── */
function toggleFavori(id) {
  const livre = listeLivres.find(l => l.id === id);
  if (!livre) return;
  livre.favori = !livre.favori;
  
  if (utilisateurConnecte) {
    if (!baseUtilisateurs[utilisateurConnecte.email].favoris) {
      baseUtilisateurs[utilisateurConnecte.email].favoris = [];
    }
    const favoris = baseUtilisateurs[utilisateurConnecte.email].favoris;
    if (livre.favori) {
      if (!favoris.includes(id)) favoris.push(id);
    } else {
      const idx = favoris.indexOf(id);
      if (idx !== -1) favoris.splice(idx, 1);
    }
    sauvegarderUtilisateurs();
  }
  afficherToast(livre.favori ? 'Ajouté aux favoris' : 'Retiré des favoris', 'info');
}

function estFavori(id) {
  if (utilisateurConnecte && baseUtilisateurs[utilisateurConnecte.email]?.favoris) {
    return baseUtilisateurs[utilisateurConnecte.email].favoris.includes(id);
  }
  const livre = listeLivres.find(l => l.id === id);
  return livre ? livre.favori : false;
}

/* ── Navigation mobile ── */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav-principal');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('ouvert'));
  }

  majNavConnecte();

  const page = document.body.id;
  if (page === 'accueil') initAccueil();
  else if (page === 'catalogue') initCatalogue();
  else if (page === 'inscription') initInscription();
  else if (page === 'connexion') initConnexion();
  else if (page === 'profil') initProfil();
  else if (page === 'contact') initContact();
});

function majNavConnecte() {
  const actions = document.querySelector('.nav-actions');
  if (!actions) return;
  if (utilisateurConnecte) {
    const btnConnexion = actions.querySelector('a[href="connexion.html"]');
    if (btnConnexion) {
      btnConnexion.href = 'profil.html';
      btnConnexion.className = 'btn btn-contour-blanc';
      btnConnexion.innerHTML = `<i class="fas fa-circle-user"></i>&nbsp; ${utilisateurConnecte.prenom || utilisateurConnecte.nom.split(' ')[0]}`;
    }
  }
}

/* ══════════════════════════════
   PAGE ACCUEIL
══════════════════════════════ */
function initAccueil() {
  const compteurs = document.querySelectorAll('.stat-nombre[data-fin]');
  compteurs.forEach(el => {
    const fin = parseInt(el.dataset.fin);
    const suffixe = el.dataset.suffixe || '';
    const duree = 1800;
    const debut = Date.now();
    const timer = setInterval(() => {
      const p = Math.min((Date.now() - debut) / duree, 1);
      const val = Math.floor(p * fin);
      el.textContent = val.toLocaleString('fr-FR') + suffixe;
      if (p >= 1) clearInterval(timer);
    }, 16);
  });

  const conteneur = document.getElementById('livresPopulaires');
  if (conteneur) {
    const pop = listeLivres.slice(0, 4);
    conteneur.innerHTML = pop.map(l => carteLivreMini(l)).join('');
  }
}

function carteLivreMini(l) {
  return `
  <div class="carte-livre">
    <div class="livre-couverture" style="background:${l.couleur};">
      <span class="badge-nouveau">Nouveau</span>
      <i class="${l.icone} livre-icone"></i>
    </div>
    <div class="livre-info">
      <div class="livre-genre">${l.categorie}</div>
      <h3 class="livre-titre">${l.titre}</h3>
      <p class="livre-prix">${l.prix.toLocaleString('fr-FR')} FCFA</p>
      <div class="livre-actions">
        <a href="catalogue.html" class="btn btn-reserv">Réserver</a>
        <a href="catalogue.html" class="btn btn-contour">Détails</a>
      </div>
    </div>
  </div>`;
}

/* ══════════════════════════════
   PAGE CATALOGUE
══════════════════════════════ */
function initCatalogue() {
  const params = new URLSearchParams(window.location.search);
  const catURL = params.get('cat');

  const conteneurFiltres = document.getElementById('filtres-categorie');
  if (conteneurFiltres) {
    const cats = ['all', ...new Set(listeLivres.map(l => l.categorie))];
    conteneurFiltres.innerHTML = cats.map(c =>
      `<button class="filtre-btn${c === 'all' ? ' active' : ''}" data-category="${c}">
        ${c === 'all' ? '<i class="fas fa-th-large"></i> Tous' : c}
      </button>`
    ).join('');
    conteneurFiltres.querySelectorAll('.filtre-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        conteneurFiltres.querySelectorAll('.filtre-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filtrerLivres(this.dataset.category);
      });
    });
    if (catURL) {
      const btn = [...conteneurFiltres.querySelectorAll('.filtre-btn')].find(b => b.dataset.category.toLowerCase() === catURL.toLowerCase());
      if (btn) btn.click();
    }
  }

  afficherLivres(listeLivres);
  calculerTotalGeneral();

  const champ = document.getElementById('recherche-catalogue');
  if (champ) {
    champ.addEventListener('input', function() {
      const terme = this.value.toLowerCase();
      const filtres = listeLivres.filter(l =>
        l.titre.toLowerCase().includes(terme) ||
        l.categorie.toLowerCase().includes(terme)
      );
      afficherLivres(filtres);
    });
  }

  const curseur = document.getElementById('curseur-prix');
  const affichePrix = document.getElementById('prix-max-affiche');
  if (curseur && affichePrix) {
    curseur.addEventListener('input', function() {
      affichePrix.textContent = parseInt(this.value).toLocaleString('fr-FR') + ' FCFA';
      const max = parseInt(this.value);
      const filtres = listeLivres.filter(l => l.prix <= max);
      afficherLivres(filtres);
    });
  }

  const triSelect = document.querySelector('#triSelect');
  if (triSelect) {
    triSelect.addEventListener('change', function() {
      let livres = [...listeLivres];
      if (this.value === 'titreAsc') livres.sort((a,b) => a.titre.localeCompare(b.titre));
      else if (this.value === 'titreDesc') livres.sort((a,b) => b.titre.localeCompare(a.titre));
      else if (this.value === 'prixAsc') livres.sort((a,b) => a.prix - b.prix);
      else if (this.value === 'prixDesc') livres.sort((a,b) => b.prix - a.prix);
      else if (this.value === 'recent') livres.reverse();
      afficherLivres(livres);
    });
  }
}

function filtrerLivres(categorie) {
  const filtres = categorie === 'all' ? listeLivres : listeLivres.filter(l => l.categorie === categorie);
  afficherLivres(filtres);
}

function afficherLivres(livres) {
  const conteneur = document.querySelector('.grille-livres');
  if (!conteneur) return;
  const nbResultats = document.getElementById('resultatsCount');
  if (nbResultats) nbResultats.innerHTML = `<i class="fas fa-books"></i>&nbsp; ${livres.length} résultat${livres.length > 1 ? 's' : ''} trouvé${livres.length > 1 ? 's' : ''}`;

  if (livres.length === 0) {
    conteneur.innerHTML = '<p style="text-align:center;color:#5a4a3a;padding:3rem;grid-column:1/-1;">Aucun ouvrage trouvé.</p>';
    return;
  }

  conteneur.innerHTML = livres.map(l => {
    const articlePanier = panier.find(item => item.id === l.id);
    const qty = articlePanier ? articlePanier.quantite : 0;
    const dispo = l.stock > 0 ? `<span class="livre-stock">Stock : ${l.stock}</span>` : `<span class="livre-stock rupture">Épuisé</span>`;
    const estFav = estFavori(l.id);
    return `
    <div class="carte-livre" data-id="${l.id}">
      <div class="livre-couverture" style="background:${l.couleur};">
        ${l.stock > 3 ? '<span class="badge-nouveau">Disponible</span>' : l.stock > 0 ? '<span class="badge-populaire">Limité</span>' : ''}
        <i class="${l.icone} livre-icone"></i>
      </div>
      <div class="livre-info">
        <div class="livre-genre">${l.categorie}</div>
        <h3 class="livre-titre">${l.titre}</h3>
        <p class="livre-prix">${l.prix.toLocaleString('fr-FR')} FCFA</p>
        ${dispo}
        <div class="quantite-controls">
          <button class="btn-moins" data-id="${l.id}" ${l.stock === 0 ? 'disabled' : ''}>−</button>
          <input type="number" class="quantite" data-id="${l.id}" value="${qty}" min="0" max="${l.stock}" ${l.stock === 0 ? 'disabled' : ''} />
          <button class="btn-plus" data-id="${l.id}" ${l.stock === 0 ? 'disabled' : ''}>+</button>
        </div>
        <p class="total-livre" data-id="${l.id}">Sous-total : ${(l.prix * qty).toLocaleString('fr-FR')} FCFA</p>
        <button class="btn-favori" data-id="${l.id}" style="background:none;border:none;cursor:pointer;color:${estFav ? '#d4a017' : '#999'};margin-top:0.5rem;">
          <i class="fas fa-heart"></i> ${estFav ? 'Favori' : 'Ajouter aux favoris'}
        </button>
      </div>
    </div>`;
  }).join('');

  document.querySelectorAll('.btn-plus').forEach(btn => {
    btn.addEventListener('click', function() { changerQuantite(parseInt(this.dataset.id), +1); });
  });
  document.querySelectorAll('.btn-moins').forEach(btn => {
    btn.addEventListener('click', function() { changerQuantite(parseInt(this.dataset.id), -1); });
  });
  document.querySelectorAll('.quantite').forEach(input => {
    input.addEventListener('change', function() {
      const id = parseInt(this.dataset.id);
      const max = parseInt(this.max);
      let val = parseInt(this.value);
      if (isNaN(val) || val < 0) val = 0;
      if (val > max) { val = max; afficherToast(`Stock max : ${max} exemplaires`, 'erreur'); }
      this.value = val;
      mettreAJourPanier(id, val);
    });
  });
  document.querySelectorAll('.btn-favori').forEach(btn => {
    btn.addEventListener('click', function() {
      const id = parseInt(this.dataset.id);
      toggleFavori(id);
      afficherLivres(livres);
    });
  });
}

function changerQuantite(id, delta) {
  const input = document.querySelector(`.quantite[data-id="${id}"]`);
  if (!input) return;
  const max = parseInt(input.max);
  let val = parseInt(input.value) + delta;
  if (val < 0) val = 0;
  if (val > max) { afficherToast(`Stock maximum : ${max} exemplaires`, 'erreur'); return; }
  input.value = val;
  mettreAJourPanier(id, val);
}

function mettreAJourPanier(id, quantite) {
  const livre = listeLivres.find(l => l.id === id);
  if (!livre) return;
  if (quantite === 0) {
    panier = panier.filter(item => item.id !== id);
  } else {
    const existe = panier.find(item => item.id === id);
    if (existe) existe.quantite = quantite;
    else panier.push({ id, titre: livre.titre, prix: livre.prix, quantite });
  }
  const totalEl = document.querySelector(`.total-livre[data-id="${id}"]`);
  if (totalEl) totalEl.textContent = `Sous-total : ${(livre.prix * quantite).toLocaleString('fr-FR')} FCFA`;
  sauvegarderPanier();
  calculerTotalGeneral();
}

function calculerTotalGeneral() {
  const total = panier.reduce((s, a) => s + a.prix * a.quantite, 0);
  const el = document.getElementById('totalGeneral');
  if (!el) return;
  if (panier.length === 0) {
    el.innerHTML = '<span style="color:rgba(90,74,58,0.6);font-size:.9rem;">Aucun ouvrage sélectionné</span>';
    return;
  }
  el.innerHTML = `
    <span><strong>${panier.length}</strong> ouvrage${panier.length > 1 ? 's' : ''} sélectionné${panier.length > 1 ? 's' : ''}</span>
    <strong style="font-size:1.3rem;color:#d4a017;">Total : ${total.toLocaleString('fr-FR')} FCFA</strong>
    <button class="btn btn-or" id="btn-commander"><i class="fas fa-shopping-bag"></i>&nbsp; Passer commande</button>
  `;
  document.getElementById('btn-commander')?.addEventListener('click', passerCommande);
}

function passerCommande() {
  if (!utilisateurConnecte) {
    afficherToast('Veuillez vous connecter pour passer commande.', 'erreur');
    setTimeout(() => window.location.href = 'connexion.html', 1800);
    return;
  }
  if (panier.length === 0) { afficherToast('Votre sélection est vide.', 'info'); return; }
  const total = panier.reduce((s, a) => s + a.prix * a.quantite, 0);
  const commande = {
    date: new Date().toLocaleDateString('fr-FR'),
    articles: [...panier],
    total
  };
  if (!baseUtilisateurs[utilisateurConnecte.email].commandes) {
    baseUtilisateurs[utilisateurConnecte.email].commandes = [];
  }
  baseUtilisateurs[utilisateurConnecte.email].commandes.push(commande);
  utilisateurConnecte = baseUtilisateurs[utilisateurConnecte.email];
  localStorage.setItem('iscom_connecte', JSON.stringify(utilisateurConnecte));
  sauvegarderUtilisateurs();
  panier = [];
  sauvegarderPanier();
  afficherToast(`Commande passée avec succès ! Total : ${total.toLocaleString('fr-FR')} FCFA`, 'succes');
  setTimeout(() => afficherLivres(listeLivres), 200);
  calculerTotalGeneral();
}

/* ══════════════════════════════
   PAGE INSCRIPTION
══════════════════════════════ */
function initInscription() {
  const form = document.getElementById('form-inscription');
  if (!form) return;

  const mdpInput = document.getElementById('motdepasse');
  const barre = document.getElementById('force-barre');
  const texte = document.getElementById('force-texte');
  if (mdpInput && barre) {
    mdpInput.addEventListener('input', function() {
      const v = this.value;
      let force = 0;
      if (v.length >= 8) force++;
      if (/[A-Z]/.test(v)) force++;
      if (/[0-9]/.test(v)) force++;
      if (/[^A-Za-z0-9]/.test(v)) force++;
      const pcts = [0, 25, 50, 75, 100];
      const cols = ['transparent','#e74c3c','#e67e22','#f1c40f','#27ae60'];
      const labels = ['','Très faible','Faible','Moyen','Fort'];
      barre.style.width = pcts[force] + '%';
      barre.style.background = cols[force];
      if (texte) texte.textContent = labels[force];
    });
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const prenom = document.getElementById('prenom')?.value.trim() || '';
    const nom = document.getElementById('nom')?.value.trim() || '';
    const email = document.getElementById('email')?.value.trim() || '';
    const tel = document.getElementById('telephone')?.value.trim() || '';
    const mdp = document.getElementById('motdepasse')?.value || '';
    const conf = document.getElementById('confirmer')?.value || '';
    const type = document.getElementById('type')?.value || 'standard';
    const cgu = document.querySelector('input[name="cgu"]')?.checked;

    if (!prenom || !nom || !email || !mdp || !conf) {
      afficherToast('Veuillez remplir tous les champs obligatoires.', 'erreur'); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      afficherToast('Adresse e-mail invalide.', 'erreur'); return;
    }
    if (mdp.length < 8) {
      afficherToast('Le mot de passe doit contenir au moins 8 caractères.', 'erreur'); return;
    }
    if (mdp !== conf) {
      afficherToast('Les mots de passe ne correspondent pas.', 'erreur'); return;
    }
    if (!cgu) {
      afficherToast('Vous devez accepter les conditions d\'utilisation.', 'erreur'); return;
    }
    if (baseUtilisateurs[email]) {
      afficherToast('Cet e-mail est déjà utilisé.', 'erreur'); return;
    }

    baseUtilisateurs[email] = {
      nom: `${prenom} ${nom}`,
      prenom, nomFamille: nom, email, tel,
      password: mdp, type,
      dateInscription: new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
      commandes: [], favoris: []
    };
    sauvegarderUtilisateurs();
    afficherToast('Compte créé avec succès ! Redirection…', 'succes');
    setTimeout(() => window.location.href = 'connexion.html', 2000);
  });
}

/* ══════════════════════════════
   PAGE CONNEXION
══════════════════════════════ */
function initConnexion() {
  if (utilisateurConnecte) {
    afficherToast(`Déjà connecté en tant que ${utilisateurConnecte.nom}`, 'info');
    setTimeout(() => window.location.href = 'profil.html', 1500);
    return;
  }

  const form = document.getElementById('form-connexion');
  if (!form) return;

  const toggleBtn = document.querySelector('.toggle-mdp');
  const mdpInput = document.getElementById('motdepasse');
  if (toggleBtn && mdpInput) {
    toggleBtn.addEventListener('click', () => {
      const visible = mdpInput.type === 'text';
      mdpInput.type = visible ? 'password' : 'text';
      toggleBtn.querySelector('i').className = visible ? 'fas fa-eye' : 'fas fa-eye-slash';
    });
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email')?.value.trim() || '';
    const mdp = document.getElementById('motdepasse')?.value || '';

    if (!email || !mdp) { afficherToast('Veuillez remplir tous les champs.', 'erreur'); return; }
    const user = baseUtilisateurs[email];
    if (!user) { afficherToast('Aucun compte trouvé pour cet e-mail.', 'erreur'); return; }
    if (user.password !== mdp) { afficherToast('Mot de passe incorrect.', 'erreur'); return; }

    utilisateurConnecte = user;
    localStorage.setItem('iscom_connecte', JSON.stringify(utilisateurConnecte));
    localStorage.setItem('iscom_user_email', email);
    localStorage.setItem('iscom_user_nom', user.nom);
    afficherToast(`Bienvenue, ${user.prenom || user.nom} ! Connexion réussie.`, 'succes');
    setTimeout(() => window.location.href = 'profil.html', 1500);
  });
}

/* ══════════════════════════════
   PAGE PROFIL
══════════════════════════════ */
function initProfil() {
  if (!utilisateurConnecte) {
    afficherToast('Veuillez vous connecter.', 'erreur');
    setTimeout(() => window.location.href = 'connexion.html', 1500);
    return;
  }

  const u = utilisateurConnecte;

  const nomEl = document.getElementById('profil-nom');
  const emailEl = document.getElementById('profil-email');
  const badgeEl = document.getElementById('profil-badge');
  const dateSpan = document.getElementById('profil-date');

  if (nomEl) nomEl.textContent = u.nom;
  if (emailEl) emailEl.textContent = u.email;
  if (badgeEl) {
    let typeLabel = 'Standard';
    if (u.type === 'etudiant') typeLabel = 'Étudiant';
    if (u.type === 'premium') typeLabel = 'Premium';
    badgeEl.innerHTML = `<i class="fas fa-crown"></i> Membre ${typeLabel}`;
  }
  if (dateSpan) dateSpan.textContent = u.dateInscription || 'Janvier 2025';

  const nbCmds = (u.commandes || []).length;
  const totalDep = (u.commandes || []).reduce((s, c) => s + c.total, 0);
  const nbCommEl = document.getElementById('stat-commandes');
  const totalDepEl = document.getElementById('stat-total');
  const panierEl = document.getElementById('stat-panier');
  if (nbCommEl) nbCommEl.textContent = nbCmds;
  if (totalDepEl) totalDepEl.textContent = totalDep.toLocaleString('fr-FR') + ' FCFA';
  if (panierEl) panierEl.textContent = panier.length;

  document.querySelectorAll('.onglet-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.onglet-btn').forEach(b => b.classList.remove('actif'));
      document.querySelectorAll('.onglet-contenu').forEach(c => c.classList.remove('actif'));
      this.classList.add('actif');
      const id = 'onglet-' + this.dataset.onglet;
      document.getElementById(id)?.classList.add('actif');
    });
  });

  document.querySelectorAll('[data-onglet-nav]').forEach(a => {
    a.addEventListener('click', function(e) {
      e.preventDefault();
      const onglet = this.dataset.ongletNav;
      document.querySelectorAll('.onglet-btn').forEach(b => {
        if (b.dataset.onglet === onglet) b.click();
      });
      document.querySelectorAll('[data-onglet-nav]').forEach(el => el.classList.remove('actif'));
      this.classList.add('actif');
    });
  });

  afficherHistorique();
  afficherFavoris();

  const prenomInput = document.getElementById('param-prenom');
  const nomInput = document.getElementById('param-nom');
  const emailInput = document.getElementById('param-email');
  const telInput = document.getElementById('param-telephone');
  if (prenomInput) prenomInput.value = u.prenom || '';
  if (nomInput) nomInput.value = u.nomFamille || '';
  if (emailInput) emailInput.value = u.email;
  if (telInput) telInput.value = u.tel || '';

  window.deconnecter = function() {
    utilisateurConnecte = null;
    localStorage.removeItem('iscom_connecte');
    localStorage.removeItem('iscom_user_email');
    afficherToast('Déconnecté avec succès.', 'succes');
    setTimeout(() => window.location.href = 'accueil.html', 1500);
  };

  window.sauvegarderProfil = function() {
    if (prenomInput) u.prenom = prenomInput.value;
    if (nomInput) u.nomFamille = nomInput.value;
    if (telInput) u.tel = telInput.value;
    u.nom = `${u.prenom} ${u.nomFamille}`;
    baseUtilisateurs[u.email] = u;
    sauvegarderUtilisateurs();
    if (nomEl) nomEl.textContent = u.nom;
    afficherToast('Profil mis à jour avec succès.', 'succes');
  };
}

function afficherHistorique() {
  const el = document.getElementById('liste-historique');
  if (!el) return;
  const cmds = (utilisateurConnecte.commandes || []).slice().reverse();
  if (cmds.length === 0) {
    el.innerHTML = '<p style="color:#5a4a3a;">Aucune commande pour le moment.</p>';
    return;
  }
  el.innerHTML = cmds.map(c => `
    <div class="item-emprunt">
      <div class="emprunt-couverture" style="background:linear-gradient(145deg,#2e5e45,#1b3a2d);">
        <i class="fas fa-shopping-bag" style="font-size:1.4rem;"></i>
      </div>
      <div class="emprunt-info">
        <h4 class="emprunt-titre">Commande du ${c.date}</h4>
        <p class="emprunt-auteur">${c.articles.map(a => `${a.titre} × ${a.quantite}`).join(', ')}</p>
      </div>
      <div>
        <span class="statut statut-retourne"><i class="fas fa-check"></i> Validée</span>
        <p style="font-size:.82rem;color:#d4a017;font-weight:700;margin-top:.4rem;">${c.total.toLocaleString('fr-FR')} FCFA</p>
      </div>
    </div>
  `).join('');
}

function afficherFavoris() {
  const el = document.getElementById('liste-favoris');
  if (!el) return;
  const favorisIds = utilisateurConnecte.favoris || [];
  if (favorisIds.length === 0) {
    el.innerHTML = '<p style="color:#5a4a3a;">Aucun favori pour le moment.</p>';
    return;
  }
  const favorisLivres = listeLivres.filter(l => favorisIds.includes(l.id));
  el.innerHTML = favorisLivres.map(l => `
    <div class="carte-livre">
      <div class="livre-couverture" style="background:${l.couleur};">
        <i class="${l.icone} livre-icone"></i>
      </div>
      <div class="livre-info">
        <div class="livre-genre">${l.categorie}</div>
        <h3 class="livre-titre">${l.titre}</h3>
        <p class="livre-prix">${l.prix.toLocaleString('fr-FR')} FCFA</p>
        <div class="livre-actions">
          <a href="catalogue.html" class="btn btn-reserv">Commander</a>
          <button class="btn btn-contour" onclick="toggleFavori(${l.id}); window.location.reload();">
            <i class="fas fa-heart-crack"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════
   PAGE CONTACT
══════════════════════════════ */
function initContact() {
  if (utilisateurConnecte) {
    const champNom = document.getElementById('c-nom');
    const champEmail = document.getElementById('c-email');
    if (champNom) champNom.value = utilisateurConnecte.nom;
    if (champEmail) champEmail.value = utilisateurConnecte.email;
  }

  const form = document.getElementById('form-contact');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nom = document.getElementById('c-nom')?.value.trim();
    const email = document.getElementById('c-email')?.value.trim();
    const sujet = document.getElementById('c-sujet')?.value || 'Demande';
    const msg = document.getElementById('c-message')?.value.trim();
    if (!nom || !email || !msg) { afficherToast('Veuillez remplir les champs obligatoires.', 'erreur'); return; }
    afficherToast('Message envoyé avec succès ! Nous vous répondrons sous 48h.', 'succes');
    form.reset();
    if (utilisateurConnecte) {
      if (document.getElementById('c-nom')) document.getElementById('c-nom').value = utilisateurConnecte.nom;
      if (document.getElementById('c-email')) document.getElementById('c-email').value = utilisateurConnecte.email;
    }
  });
}