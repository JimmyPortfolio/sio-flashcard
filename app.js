const $ = id => document.getElementById(id);
const STORE_KEY = "sioflash-private-v1";
const initialSubjects = [
 {id:"cyber",name:"Cybersécurité",emoji:"🔐"},
 {id:"reseaux",name:"Réseaux",emoji:"🌐"},
 {id:"systemes",name:"Systèmes",emoji:"🖥️"},
 {id:"dev",name:"Développement B1",emoji:"💻"},
 {id:"cejm",name:"CEJM",emoji:"⚖️"},
 {id:"anglais",name:"Anglais informatique",emoji:"🇬🇧"},
 {id:"maths",name:"Mathématiques",emoji:"🔢"},
 {id:"sql",name:"Bases de données & SQL",emoji:"🗄️"},
 {id:"web",name:"HTML & CSS",emoji:"🧩"},
 {id:"python",name:"Python & algorithmique",emoji:"🐍"},
 {id:"iot",name:"IoT & objets connectés",emoji:"📡"},
 {id:"culture",name:"Culture informatique",emoji:"🧠"}
];
const starter = {
 cyber:[
 ["Que signifie le triptyque CIA ?","Confidentialité, intégrité et disponibilité."],
 ["Qu’est-ce que la confidentialité ?","Seules les personnes autorisées peuvent accéder aux informations."],
 ["Qu’est-ce que l’intégrité ?","Les données restent exactes et ne sont pas modifiées illicitement."],
 ["Qu’est-ce que la disponibilité ?","Les systèmes et les données restent accessibles quand nécessaire."],
 ["Qu’est-ce que le phishing ?","Une fraude qui pousse une victime à divulguer des informations."],
 ["À quoi sert le hachage ?","À produire une empreinte pour vérifier l’intégrité d’une donnée."],
 ["Qu’est-ce qu’un rançongiciel ?","Un logiciel malveillant qui chiffre ou bloque des données contre rançon."],
 ["Quel est le rôle d’un pare-feu ?","Filtrer les communications réseau selon des règles de sécurité."],
 ["Qu’est-ce que l’authentification ?","Vérifier l’identité d’un utilisateur ou d’un équipement."],
 ["Que signifie RGPD ?","Règlement général sur la protection des données."]
 ],
 reseaux:[
 ["Que signifie DHCP ?","Dynamic Host Configuration Protocol : attribue automatiquement une configuration IP."],
 ["À quoi sert le DNS ?","À traduire un nom de domaine en adresse IP."],
 ["Que signifie TCP ?","Transmission Control Protocol : transport fiable et orienté connexion."],
 ["Quel est le rôle d’une adresse IP ?","Identifier une interface sur un réseau IP."],
 ["À quoi sert un VLAN ?","À segmenter logiquement un réseau local."],
 ["Quel est le rôle d’un routeur ?","Relier plusieurs réseaux et acheminer les paquets IP."],
 ["À quoi sert la commande ping ?","Tester la connectivité vers une autre machine."]
 ],
 systemes:[
 ["Qu’est-ce qu’un système d’exploitation ?","Le logiciel qui gère le matériel et les applications."],
 ["À quoi sert ipconfig ?","Afficher la configuration réseau sous Windows."],
 ["À quoi sert chmod sous Linux ?","Modifier les permissions d’accès aux fichiers et dossiers."],
 ["Qu’est-ce qu’un compte administrateur ?","Un compte disposant de privilèges élevés pour gérer le système."],
 ["À quoi sert le Gestionnaire des tâches ?","Observer les processus, performances et applications de Windows."]
 ],
 dev:[
 ["À quoi sert HTML ?","À structurer le contenu d’une page web."],
 ["À quoi sert CSS ?","À définir la présentation et la mise en forme d’une page."],
 ["À quoi sert JavaScript ?","À ajouter du comportement et de l’interactivité aux pages web."],
 ["Qu’est-ce qu’une variable ?","Un espace nommé qui stocke une valeur."],
 ["À quoi sert une condition if ?","À exécuter un bloc selon qu’une condition est vraie ou fausse."]
 ],
 cejm:[
 ["Que signifie PIB ?","Produit intérieur brut : mesure la richesse produite sur un territoire."],
 ["Qu’est-ce que l’inflation ?","Une hausse générale et durable du niveau des prix."],
 ["Quel est le rôle du droit ?","Organiser la vie en société et encadrer les relations."],
 ["Qu’est-ce qu’une entreprise ?","Une organisation qui produit des biens ou services." ]
 ],
 anglais:[
 ["Comment traduire “password” ?","Mot de passe."],
 ["Comment traduire “data breach” ?","Violation de données."],
 ["Comment traduire “backup” ?","Sauvegarde."],
 ["Comment traduire “network” ?","Réseau."],
 ["Comment traduire “cyber threat” ?","Cybermenace."]
 ],
 maths:[
 ["Comment convertir un binaire en décimal ?","Additionner les puissances de 2 correspondant aux bits égaux à 1."],
 ["Quelle est la base de l’hexadécimal ?","La base 16 : chiffres 0 à 9 et lettres A à F."],
 ["Combien vaut A en hexadécimal ?","10 en décimal."],
 ["Combien vaut F en hexadécimal ?","15 en décimal."]
 ],

 sql:[
 ["Que signifie SQL ?","Structured Query Language : langage de requête pour les bases de données relationnelles."],
 ["À quoi sert SELECT ?","À lire des données dans une ou plusieurs tables."],
 ["À quoi sert INSERT ?","À ajouter une ou plusieurs lignes dans une table."],
 ["À quoi sert UPDATE ?","À modifier des lignes existantes."],
 ["À quoi sert DELETE ?","À supprimer des lignes d'une table."],
 ["Qu'est-ce qu'une clé primaire ?","Un attribut (ou groupe d'attributs) qui identifie chaque ligne de façon unique."],
 ["Qu'est-ce qu'une clé étrangère ?","Un attribut qui référence une clé candidate d'une autre table, souvent sa clé primaire."],
 ["À quoi sert WHERE ?","À filtrer les lignes selon une condition."],
 ["À quoi sert ORDER BY ?","À trier le résultat d'une requête."],
 ["Que fait COUNT(*) ?","Compte le nombre de lignes retournées."],
 ["Qu'est-ce qu'une jointure INNER JOIN ?","Elle conserve les lignes qui ont une correspondance dans les deux tables."],
 ["Qu'est-ce qu'une relation 1-N ?","Une occurrence de la première entité peut être liée à plusieurs occurrences de la seconde."],
 ["Pourquoi normaliser une base ?","Réduire les redondances et les anomalies d'insertion, de mise à jour et de suppression."],
 ["À quoi sert GROUP BY ?","À regrouper les lignes partageant une même valeur afin d'utiliser des agrégats."],
 ["Qu'est-ce qu'une transaction ACID ?","Une transaction respectant atomicité, cohérence, isolation et durabilité."]
 ],
 web:[
 ["Quelle est la différence entre HTML et CSS ?","HTML structure le contenu ; CSS gère sa présentation visuelle."],
 ["À quoi sert la balise <a> ?","À créer un lien hypertexte."],
 ["À quoi sert la balise <img> ?","À intégrer une image ; l'attribut alt décrit son contenu."],
 ["Quel attribut associe un label à un champ ?","L'attribut for du label doit correspondre à l'id du champ."],
 ["À quoi sert une classe CSS ?","À appliquer des règles de style à plusieurs éléments portant la même classe."],
 ["Que fait display: flex ?","Active une mise en page flexible pour organiser les éléments d'un conteneur."],
 ["Quelle différence entre id et class ?","Un id identifie normalement un élément unique ; une classe peut être réutilisée."],
 ["À quoi sert la balise <form> ?","À regrouper des champs pour recueillir et envoyer des données."],
 ["Que signifie responsive design ?","Adapter la mise en page aux différentes tailles d'écran."],
 ["À quoi sert la propriété box-sizing: border-box ?","Inclure padding et bordure dans la largeur et la hauteur déclarées."],
 ["Quel est le rôle de JavaScript dans une page web ?","Gérer les interactions et modifier dynamiquement le contenu ou le comportement."],
 ["Que renvoie document.querySelector() ?","Le premier élément correspondant au sélecteur CSS, ou null."],
 ["À quoi sert addEventListener ?","À enregistrer une fonction qui sera appelée lors d'un événement."],
 ["Pourquoi utiliser l'attribut alt sur une image ?","Pour fournir une alternative textuelle, notamment aux lecteurs d'écran."],
 ["Que signifie HTTPS ?","HTTP protégé par TLS pour chiffrer et authentifier la connexion au serveur."]
 ],
 python:[
 ["Comment créer une variable en Python ?","Par affectation, par exemple : nom = 'Alice'."],
 ["Quel type représente un entier ?","int."],
 ["Quel type représente une chaîne de caractères ?","str."],
 ["À quoi sert une boucle for ?","À parcourir les éléments d'une séquence ou d'un itérable."],
 ["À quoi sert une boucle while ?","À répéter un bloc tant qu'une condition reste vraie."],
 ["Comment définir une fonction ?","Avec le mot-clé def, suivi du nom et des paramètres."],
 ["À quoi sert return ?","À renvoyer un résultat depuis une fonction."],
 ["Quelle est la différence entre = et == ?","= affecte une valeur ; == compare deux valeurs."],
 ["À quoi sert une liste ?","À stocker une collection ordonnée et modifiable d'éléments."],
 ["Comment accéder au premier élément d'une liste ?","Avec l'indice 0 : ma_liste[0]."],
 ["À quoi sert try/except ?","À gérer les exceptions pouvant survenir pendant l'exécution."],
 ["Que fait len() ?","Renvoie le nombre d'éléments d'un objet compatible."],
 ["Que signifie algorithmique ?","Étude et conception de méthodes finies pour résoudre un problème."],
 ["Qu'est-ce qu'une condition ?","Une expression évaluée comme vraie ou fausse qui contrôle le déroulement du programme."],
 ["Pourquoi commenter son code ?","Pour expliquer les choix et faciliter la lecture et la maintenance."]
 ],
 iot:[
 ["Que signifie IoT ?","Internet of Things, ou Internet des objets."],
 ["Qu'est-ce qu'un objet connecté ?","Un appareil doté de capteurs, d'un traitement et d'une connectivité pour échanger des données."],
 ["À quoi sert un capteur ?","À mesurer une grandeur physique ou détecter un événement."],
 ["À quoi sert un actionneur ?","À produire une action physique à partir d'une commande."],
 ["Qu'est-ce que MQTT ?","Un protocole de messagerie léger basé sur un modèle publication/abonnement."],
 ["Que signifie GPIO ?","General Purpose Input/Output : broches d'entrée/sortie configurables."],
 ["Quel est le rôle d'un microcontrôleur ?","Exécuter un programme embarqué pour contrôler un système électronique."],
 ["Pourquoi sécuriser les objets connectés ?","Pour éviter la prise de contrôle, l'espionnage, les fuites et les attaques sur le réseau."],
 ["À quoi sert le chiffrement des communications IoT ?","À protéger la confidentialité et l'intégrité des échanges."],
 ["Qu'est-ce qu'une passerelle IoT ?","Un équipement qui relie des objets à d'autres réseaux ou services."],
 ["Qu'est-ce qu'une donnée télémétrique ?","Une mesure remontée par un équipement, par exemple température ou tension."],
 ["Pourquoi mettre à jour le firmware ?","Pour corriger des bugs et des vulnérabilités et améliorer la compatibilité."],
 ["Qu'est-ce qu'une attaque par défaut d'identifiants ?","L'exploitation de mots de passe ou comptes par défaut laissés actifs."],
 ["À quoi sert le protocole BLE ?","À permettre des communications Bluetooth Low Energy à faible consommation."],
 ["Quel risque pose un objet IoT non maintenu ?","Il peut conserver des vulnérabilités connues et devenir un point d'entrée."]
 ],
 culture:[
 ["Que signifie open source ?","Un logiciel dont le code source est disponible selon une licence autorisant certains usages, modifications et redistributions."],
 ["Qu'est-ce qu'une machine virtuelle ?","Un environnement informatique simulé qui exécute un système invité sur un hôte."],
 ["À quoi sert un hyperviseur ?","À créer et gérer des machines virtuelles."],
 ["Quelle différence entre sauvegarde et archivage ?","La sauvegarde sert à restaurer après incident ; l'archivage conserve des données sur la durée."],
 ["Qu'est-ce qu'une API ?","Une interface permettant à des logiciels de communiquer selon des règles définies."],
 ["Que signifie SaaS ?","Software as a Service : logiciel fourni comme service via Internet."],
 ["Qu'est-ce que le cloud computing ?","L'accès à la demande à des ressources informatiques via un réseau."],
 ["À quoi sert Git ?","À suivre l'historique des modifications d'un projet et faciliter le travail collaboratif."],
 ["Qu'est-ce qu'un commit Git ?","Un enregistrement d'un ensemble de modifications dans l'historique du dépôt."],
 ["Qu'est-ce qu'une adresse MAC ?","Un identifiant de couche liaison associé à une interface réseau."],
 ["Que signifie DNS ?","Domain Name System : système qui associe des noms de domaine à des informations comme des adresses IP."],
 ["Qu'est-ce que la virtualisation ?","L'abstraction de ressources physiques pour créer des environnements logiques isolés."],
 ["À quoi sert un ticket d'incident ?","À tracer, qualifier, suivre et résoudre un incident de support."],
 ["Qu'est-ce qu'un SLA ?","Un accord de niveau de service qui définit des engagements mesurables."],
 ["Pourquoi documenter une intervention informatique ?","Pour assurer la traçabilité, faciliter le support et transmettre les informations utiles."]
 ]
};
let data = loadData(), currentSubject = null, reviewDeck = [], reviewIndex = 0, revealed = false;
function freshData(){
 const subjects = structuredClone(initialSubjects);
 const cards = [];
 subjects.forEach(s => (starter[s.id]||[]).forEach(([q,a])=>cards.push({id:crypto.randomUUID(),subjectId:s.id,q,a,fav:false,known:0,reviewed:0,lastKnown:null})));
 return {subjects,cards,theme:"dark",pinHash:null,totalReviews:0};
}
function loadData(){
 try{
  const d=JSON.parse(localStorage.getItem(STORE_KEY));
  if(d&&d.subjects&&d.cards){
   initialSubjects.forEach(s=>{if(!d.subjects.some(x=>x.id===s.id))d.subjects.push(s);});
   const known=new Set(d.cards.map(c=>c.subjectId+"|"+c.q));
   Object.entries(starter).forEach(([sid,items])=>items.forEach(([q,a])=>{if(!known.has(sid+"|"+q))d.cards.push({id:crypto.randomUUID(),subjectId:sid,q,a,fav:false,known:0,reviewed:0,lastKnown:null});}));
   return d;
  }
 }catch(e){}return freshData();
}
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(data));renderStats();}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderStats(){
 const known=data.cards.filter(c=>c.lastKnown===true).length, total=data.cards.length, pct=total?Math.round(known/total*100):0;
 $("progressPercent").textContent=pct+"%";$("progressBar").style.width=pct+"%";$("knownCount").textContent=known;$("totalCount").textContent=total;$("reviewCount").textContent=data.totalReviews||0;
}
function renderSubjects(){
 $("subjectGrid").innerHTML=data.subjects.map(s=>`<button class="subject-tile" data-subject="${esc(s.id)}"><span class="subject-icon">${esc(s.emoji)}</span><strong>${esc(s.name)}</strong><small>${data.cards.filter(c=>c.subjectId===s.id).length} flashcards</small></button>`).join("");
 document.querySelectorAll("[data-subject]").forEach(b=>b.onclick=()=>openSubject(b.dataset.subject));
}
function showPage(name){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 const target=$(name+"Page");if(target)target.classList.add("active");
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
}
function openSubject(id){
 currentSubject=data.subjects.find(s=>s.id===id);if(!currentSubject)return;
 $("subjectEmoji").textContent=currentSubject.emoji;$("subjectTitle").textContent=currentSubject.name;
 const cards=data.cards.filter(c=>c.subjectId===id);$("subjectMeta").textContent=cards.length+" flashcards disponibles";
 $("cardList").innerHTML=cards.map(c=>`<div class="card-row"><div class="row-text"><b>${esc(c.q)}</b><small>${esc(c.a)}</small></div><button class="star-btn" data-fav="${c.id}" aria-label="Favori">${c.fav?"★":"☆"}</button></div>`).join("")||'<p class="muted">Aucune carte pour le moment. Crée ta première flashcard !</p>';
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const c=data.cards.find(x=>x.id===b.dataset.fav);c.fav=!c.fav;save();openSubject(id);});
 showPage("subject");
}
function renderFavorites(){
 const list=data.cards.filter(c=>c.fav);
 $("favoriteList").innerHTML=list.map(c=>`<div class="card-row"><div class="row-text"><b>${esc(c.q)}</b><small>${esc(c.a)}</small><small>${esc(data.subjects.find(s=>s.id===c.subjectId)?.name||"")}</small></div><button class="star-btn" data-fav="${c.id}">★</button></div>`).join("")||'<p class="muted">Pas encore de favoris. Ajoute une étoile aux cartes importantes.</p>';
 document.querySelectorAll("#favoriteList [data-fav]").forEach(b=>b.onclick=()=>{data.cards.find(c=>c.id===b.dataset.fav).fav=false;save();renderFavorites();});
}
function startReview(){
 reviewDeck=data.cards.filter(c=>c.subjectId===currentSubject.id).sort(()=>Math.random()-.5);reviewIndex=0;revealed=false;showPage("review");renderReview();
}
function renderReview(){
 const c=reviewDeck[reviewIndex];
 if(!c){$("flashcard").innerHTML='<div class="card-label">BRAVO !</div><div class="flash-text">Révision terminée 🎉</div><div class="flip-hint">Tu as parcouru toutes les cartes.</div>';$("flipBtn").classList.add("hidden");$("gradeButtons").classList.add("hidden");$("reviewPosition").textContent="Terminé";$("reviewBar").style.width="100%";return;}
 $("reviewPosition").textContent=(reviewIndex+1)+" / "+reviewDeck.length;$("reviewBar").style.width=(reviewIndex/reviewDeck.length*100)+"%";
 $("cardLabel").textContent=revealed?"RÉPONSE":"QUESTION";$("flashText").textContent=revealed?c.a:c.q;
 $("flipHint").textContent=revealed?"As-tu retenu la réponse ?":"Appuie sur la carte pour révéler la réponse";
 $("flipBtn").classList.toggle("hidden",revealed);$("gradeButtons").classList.toggle("hidden",!revealed);
}
function flip(){if(!reviewDeck[reviewIndex])return;revealed=true;renderReview();}
function grade(known){
 const c=reviewDeck[reviewIndex];if(!c)return;
 c.reviewed++;if(known)c.known++;c.lastKnown=known;data.totalReviews=(data.totalReviews||0)+1;save();
 reviewIndex++;revealed=false;renderReview();
}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function applyTheme(){let theme=data.theme||"dark";if(theme==="system")theme=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=theme;$("themeSelect").value=data.theme||"dark";}
function openDialog(id){$(id).showModal();}
function closeDialog(id){$(id).close();}
$("settingsBtn").onclick=()=>showPage("settings");
$("addSubjectBtn").onclick=()=>openDialog("subjectDialog");
$("saveSubjectBtn").onclick=e=>{e.preventDefault();const name=$("newSubjectName").value.trim();if(!name)return;data.subjects.push({id:crypto.randomUUID(),name,emoji:$("newSubjectEmoji").value});save();renderSubjects();$("subjectForm").reset();closeDialog("subjectDialog");toast("Matière ajoutée");};
$("addCardBtn").onclick=()=>openDialog("cardDialog");
$("saveCardBtn").onclick=e=>{e.preventDefault();const q=$("newQuestion").value.trim(),a=$("newAnswer").value.trim();if(!q||!a)return;data.cards.unshift({id:crypto.randomUUID(),subjectId:currentSubject.id,q,a,fav:false,known:0,reviewed:0,lastKnown:null});save();$("cardForm").reset();closeDialog("cardDialog");openSubject(currentSubject.id);toast("Flashcard enregistrée");};
$("startReviewBtn").onclick=startReview;$("flashcard").onclick=flip;$("flipBtn").onclick=flip;$("knownBtn").onclick=()=>grade(true);$("againBtn").onclick=()=>grade(false);
$("favoritesShortcut").onclick=()=>{renderFavorites();showPage("favorites");};
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{if(t.dataset.tab==="favorites")renderFavorites();showPage(t.dataset.tab);});
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{if(b.dataset.go==="subject"&&currentSubject)openSubject(currentSubject.id);else showPage(b.dataset.go);});
$("themeSelect").onchange=()=>{data.theme=$("themeSelect").value;save();applyTheme();};
async function hashSecret(value){
 const bytes=new TextEncoder().encode(value);
 const digest=await crypto.subtle.digest("SHA-256",bytes);
 return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,"0")).join("");
}
$("passwordSetupBtn").onclick=()=>openDialog("passwordDialog");
$("savePasswordBtn").onclick=async e=>{
 e.preventDefault();
 const p=$("newPassword").value,p2=$("confirmPassword").value;
 if(p.length<8){toast("Le mot de passe doit contenir au moins 8 caractères");return;}
 if(p!==p2){toast("Les deux mots de passe ne correspondent pas");return;}
 data.passwordHash=await hashSecret(p);save();$("passwordForm").reset();closeDialog("passwordDialog");toast("Mot de passe activé");
};
$("pinSetupBtn").onclick=()=>openDialog("pinDialog");
$("savePinBtn").onclick=async e=>{
 e.preventDefault();const p=$("newPin").value,p2=$("confirmPin").value;
 if(!/^\d{4,6}$/.test(p)){toast("Le PIN doit contenir 4 à 6 chiffres");return;}
 if(p!==p2){toast("Les deux codes ne correspondent pas");return;}
 data.pinHash=await hashSecret(p);save();$("pinForm").reset();closeDialog("pinDialog");toast("Code PIN activé");
};
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="sio-flash-sauvegarde.json";a.click();URL.revokeObjectURL(url);toast("Sauvegarde exportée");};
$("importInput").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const imported=JSON.parse(await f.text());if(!imported.subjects||!imported.cards)throw Error();data=imported;save();applyTheme();renderSubjects();toast("Sauvegarde importée");}catch(err){toast("Fichier de sauvegarde invalide");}e.target.value="";};
$("resetBtn").onclick=()=>{if(confirm("Supprimer toutes tes cartes, matières et statistiques ? Cette action est définitive.")){data=freshData();save();applyTheme();renderSubjects();toast("Données réinitialisées");}};
function checkLock(){
 const needsPassword=!!data.passwordHash, needsPin=!!data.pinHash;
 if(!needsPassword&&!needsPin)return;
 $("app").classList.add("hidden");$("lockScreen").classList.remove("hidden");
 let stage=needsPassword?"password": "pin";
 if(stage==="pin"){$("passwordStep").classList.add("hidden");$("pinStep").classList.remove("hidden");}
 $("unlockBtn").onclick=async()=>{
  if(stage==="password"){
   if(await hashSecret($("passwordInput").value)===data.passwordHash){
    $("passwordInput").value="";
    if(needsPin){stage="pin";$("passwordStep").classList.add("hidden");$("pinStep").classList.remove("hidden");$("unlockBtn").textContent="Déverrouiller";}
    else unlockApp();
   }else{$("pinError").textContent="Mot de passe incorrect. Réessaie.";$("passwordInput").value="";}
  }else if(stage==="pin"){
   if(await hashSecret($("pinInput").value)===data.pinHash){unlockApp();}
   else{$("pinError").textContent="Code PIN incorrect. Réessaie.";$("pinInput").value="";}
  }
 };
 function unlockApp(){
  $("lockScreen").classList.add("hidden");$("app").classList.remove("hidden");$("pinError").textContent="";$("pinInput").value="";$("passwordInput").value="";
 }
}
applyTheme();renderSubjects();renderStats();checkLock();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
