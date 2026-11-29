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
 return {subjects,cards,theme:"dark",challengeRefreshHours:24,pinHash:null,totalReviews:0};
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
let reviewOriginalDeck=[], reviewRetryQueue=[], reviewRound=0, reviewMissed=[];
function startReview(){
 reviewOriginalDeck=data.cards.filter(c=>c.subjectId===currentSubject.id).sort(()=>Math.random()-.5);
 reviewDeck=reviewOriginalDeck.slice();reviewRetryQueue=[];reviewMissed=[];reviewRound=0;reviewIndex=0;revealed=false;
 showPage("review");renderReview();
}
function renderReview(){
 const c=reviewDeck[reviewIndex];
 if(!c){
  if(reviewRound===0&&reviewRetryQueue.length){reviewDeck=reviewRetryQueue.slice();reviewRetryQueue=[];reviewRound=1;reviewIndex=0;revealed=false;renderReview();return;}
  const missed=reviewMissed.length;
  $("flashcard").innerHTML=`<div class="card-label">SESSION TERMINÉE</div><div class="flash-text">${missed?`Encore ${missed} carte(s) à travailler 💪`:'Bravo, tout est maîtrisé 🎉'}</div><div class="flip-hint">${missed?'Les cartes difficiles sont marquées dans tes statistiques.':'Tu peux refaire cette révision autant de fois que tu veux.'}</div><button id="reviewReplay" class="primary full" style="margin-top:14px">↻ Refaire la révision</button><button id="reviewExit" class="secondary full" style="margin-top:9px">Retour à la matière</button>`;
  $("flipBtn").classList.add("hidden");$("gradeButtons").classList.add("hidden");$("reviewPosition").textContent="Terminé";$ ("reviewBar").style.width="100%";
  $("reviewReplay").onclick=startReview;$("reviewExit").onclick=()=>openSubject(currentSubject.id);return;
 }
 $("reviewPosition").textContent=(reviewRound?"Rappel · ":"")+(reviewIndex+1)+" / "+reviewDeck.length;
 $("reviewBar").style.width=(reviewIndex/reviewDeck.length*100)+"%";
 $("cardLabel").textContent=revealed?"RÉPONSE":"QUESTION";$ ("flashText").textContent=revealed?c.a:c.q;
 $("flipHint").textContent=revealed?"As-tu retenu la réponse ?":"Appuie sur la carte pour révéler la réponse";
 $("flipBtn").classList.toggle("hidden",revealed);$("gradeButtons").classList.toggle("hidden",!revealed);
}
function flip(){if(!reviewDeck[reviewIndex]||revealed)return;revealed=true;renderReview();}
function grade(known){
 const c=reviewDeck[reviewIndex];if(!c)return;
 c.reviewed++;if(known)c.known++;c.lastKnown=known;data.totalReviews=(data.totalReviews||0)+1;save();
 if(!known){reviewMissed.push(c);if(reviewRound===0)reviewRetryQueue.push(c);}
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
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="cyberlab-by-jim-sauvegarde.json";a.click();URL.revokeObjectURL(url);toast("Sauvegarde exportée");};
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

// Gamification, missions, CTF, exam blanc et profil local
const levels = ["Débutant SIO","Apprenti informatique","Technicien junior","Explorateur réseau","Analyste junior","Technicien confirmé","Expert réseau","Développeur confirmé","Cyber spécialiste","Master SIO"];
function xpTotal(){return Number(data.xp||0)}
function levelInfo(){const lvl=Math.floor(xpTotal()/100)+1;return {lvl,progress:xpTotal()%100,name:levels[Math.min(lvl-1,levels.length-1)]}}
function gainXP(n,reason){data.xp=(data.xp||0)+n;save();toast(`+${n} XP — ${reason}`);renderGame();}
function todayKey(){return new Date().toISOString().slice(0,10)}
function todayStats(){if(!data.daily||data.daily.date!==todayKey())data.daily={date:todayKey(),reviews:0,created:0,challenge:false,exam:false};return data.daily}
function renderGame(){const info=levelInfo(),xp=xpTotal();const daily=todayStats();if($("levelName"))$("levelName").textContent=info.name;if($("levelNum"))$("levelNum").textContent=info.lvl;if($("xpBar"))$("xpBar").style.width=info.progress+"%";if($("xpText"))$("xpText").textContent=info.progress+" / 100 XP";if($("xpTotal"))$("xpTotal").textContent=xp+" XP total";
 if($("profileName"))$("profileName").textContent=data.profileName||"Étudiant SIO";if($("profileXp"))$("profileXp").textContent=xp;if($("profileLevel"))$("profileLevel").textContent=info.lvl;if($("profileReviews"))$("profileReviews").textContent=data.totalReviews||0; if($("examHistory")){const hist=(data.examHistory||[]).slice(-5).reverse();$("examHistory").innerHTML="<h3>Historique des examens</h3>"+(hist.length?hist.map(h=>`<div class=\"exam-history-row\"><b>${h.score}/20</b><span>${h.correct}/${h.total} réponses · ${esc(h.date)}</span></div>`).join(""):`<p class=\"muted\">Aucun examen terminé pour le moment.</p>`);}
 const tasks=[{label:"Réviser 10 flashcards",desc:`${Math.min(daily.reviews,10)} / 10`,done:daily.reviews>=10,reward:"+30 XP",key:"reviews"},{label:"Réussir un challenge CTF",desc:daily.challenge?"Terminé":"À faire",done:daily.challenge,reward:"+50 XP",key:"ctf"},{label:"Faire un examen blanc",desc:daily.exam?"Terminé":"À faire",done:daily.exam,reward:"+100 XP",key:"exam"},{label:"Créer 3 flashcards",desc:`${Math.min(daily.created,3)} / 3`,done:daily.created>=3,reward:"+25 XP",key:"cards"}];
 if($("dailyTasks"))$("dailyTasks").innerHTML=tasks.map(t=>`<div class="task-item ${t.done?'done':''}"><span class="task-check">${t.done?'✓':'○'}</span><div class="task-text"><b>${t.label}</b><small>${t.desc}</small></div><strong class="task-reward">${t.reward}</strong></div>`).join("");
}
const ctfChallenges=[
 {id:"pwd",title:"Défi 01 — Le mot de passe",category:"Cybersécurité · Facile",desc:"Un utilisateur utilise admin123. Cite un défaut majeur de ce mot de passe.",answers:["faible","trop simple","simple","facile","mot de passe faible"],explain:"Il est prévisible et trop simple. Un mot de passe robuste doit être long et unique."},
 {id:"ip",title:"Défi 02 — Réseau privé",category:"Réseaux · Facile",desc:"Quelle adresse est privée : 8.8.8.8 ou 192.168.1.15 ?",answers:["192.168.1.15"],explain:"192.168.0.0/16 fait partie des plages IPv4 privées."},
 {id:"sql",title:"Défi 03 — SQL",category:"Bases de données · Intermédiaire",desc:"Complète : SELECT ___ FROM users; pour sélectionner toutes les colonnes.",answers:["*","asterisque"],explain:"L'astérisque * désigne toutes les colonnes."},
 {id:"http",title:"Défi 04 — HTTP",category:"Web · Facile",desc:"Quel code HTTP indique une requête réussie ?",answers:["200","200 ok"],explain:"HTTP 200 OK indique que la requête a réussi."},
 {id:"pyprint",title:"Défi 05 — Python print",category:"Programmation · Facile",desc:"Quelle fonction Python permet d'afficher du texte dans la console ?",answers:["print","print()"],explain:"print() affiche les données dans la sortie standard."},
 {id:"dns",title:"Défi 06 — DNS",category:"Réseaux · Facile",desc:"Quel service traduit un nom de domaine en adresse IP ?",answers:["dns","domain name system"],explain:"Le DNS associe les noms de domaine à des informations telles que les adresses IP."},
 {id:"hash",title:"Défi 07 — Hash",category:"Cybersécurité · Intermédiaire",desc:"Le hachage est-il réversible comme le chiffrement ? (oui/non)",answers:["non"],explain:"Le hachage est conçu pour être à sens unique, contrairement au chiffrement réversible avec clé."},
 {id:"linux",title:"Défi 08 — Linux",category:"Systèmes · Facile",desc:"Quelle commande affiche le répertoire courant ?",answers:["pwd"],explain:"pwd affiche le chemin du répertoire courant."},
 {id:"git",title:"Défi 09 — Git",category:"Développement · Facile",desc:"Quelle commande affiche l'état des modifications du dépôt ?",answers:["git status","status"],explain:"git status affiche l'état du working tree et de l'index."},
 {id:"mac",title:"Défi 10 — MAC",category:"Réseaux · Facile",desc:"Une adresse MAC est principalement associée à quelle couche OSI ?",answers:["2","couche 2","liaison","liaison de données"],explain:"L'adresse MAC est utilisée au niveau de la couche liaison de données."},
 {id:"https",title:"Défi 11 — HTTPS",category:"Web · Facile",desc:"HTTPS utilise TLS pour sécuriser les échanges. Vrai ou faux ?",answers:["vrai","true"],explain:"HTTPS protège HTTP grâce à TLS, notamment pour le chiffrement et l'authentification du serveur."},
 {id:"backup",title:"Défi 12 — Backup",category:"Systèmes · Facile",desc:"Comment appelle-t-on une copie permettant de restaurer des données après un incident ?",answers:["backup","sauvegarde"],explain:"Une sauvegarde permet de restaurer les données après une perte ou un incident."}
];
function refreshIntervalMs(){return (Number(data.challengeRefreshHours)||24)*3600000;}
function ensureChallengeCycle(){const bucket=Math.floor(Date.now()/refreshIntervalMs());if(data.challengeBucket!==bucket){data.challengeBucket=bucket;data.completedChallenges=[];data.quizDoneBucket=null;save();}return bucket;}
function activeCTFs(){const bucket=ensureChallengeCycle(),offset=(bucket*5)%ctfChallenges.length;return Array.from({length:5},(_,i)=>ctfChallenges[(offset+i)%ctfChallenges.length]);}
function renderCTF(){const active=activeCTFs();const next=new Date((Math.floor(Date.now()/refreshIntervalMs())+1)*refreshIntervalMs());if($("ctfCycleInfo"))$("ctfCycleInfo").textContent=`Nouveaux défis dans ${data.challengeRefreshHours||24} h · prochaine rotation ${next.toLocaleString("fr-FR")}`;
 const done=data.completedChallenges||[];$ ("ctfList").innerHTML=active.map(c=>{const completed=done.includes(c.id);return `<button class="challenge-tile ${completed?"challenge-done":""}" data-challenge="${esc(c.id)}"><span class="challenge-flag">${completed?"✓":"🚩"}</span><div><b>${esc(c.title)}</b><small>${esc(c.category)} · ${completed?"Terminé":" +30 XP"}</small></div><span class="arrow">›</span></button>`;}).join("");document.querySelectorAll("[data-challenge]").forEach(b=>b.onclick=()=>openChallenge(b.dataset.challenge));}
function openChallenge(id){activeChallenge=ctfChallenges.find(c=>c.id===id);if(!activeChallenge)return;$ ("challengeTitle").textContent=activeChallenge.title;$ ("challengeDesc").textContent=activeChallenge.desc;$ ("challengeAnswer").value="";$ ("challengeFeedback").textContent="";$ ("challengeDialog").showModal();}
$("challengeSubmitBtn").onclick=e=>{e.preventDefault();if(!activeChallenge)return;const answer=$("challengeAnswer").value.trim().toLowerCase().replace(/\s+/g," ");const ok=activeChallenge.answers.some(a=>answer===a.toLowerCase());$("challengeFeedback").textContent=ok?"Bravo ! "+activeChallenge.explain:"Non, essaie encore. Relis l'énoncé !";$ ("challengeFeedback").className=ok?"success-feedback":"error";if(ok){data.completedChallenges=data.completedChallenges||[];if(!data.completedChallenges.includes(activeChallenge.id)){data.completedChallenges.push(activeChallenge.id);gainXP(30,"CTF réussi");}todayStats().challenge=true;save();renderCTF();setTimeout(()=>$ ("challengeDialog").close(),1600);}};
function startExam(){const wanted=Number($("examLength").value)||10;examDeck=data.cards.slice().sort(()=>Math.random()-.5).slice(0,Math.min(wanted,data.cards.length));if(examDeck.length<1){toast("Ajoute des flashcards pour commencer");return;}examIndex=0;examScore=0;examSelected=null;examSeconds=examDeck.length*45;$("examSetup").classList.add("hidden");$("examResult").classList.add("hidden");$("examQuiz").classList.remove("hidden");renderExamQuestion();clearInterval(examTimer);examTimer=setInterval(()=>{examSeconds--;updateExamTimer();if(examSeconds<=0)finishExam();},1000);updateExamTimer();}
function updateExamTimer(){const m=Math.floor(Math.max(0,examSeconds)/60),s=Math.max(0,examSeconds)%60;$("examTimer").textContent=`${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;}
function renderExamQuestion(){const card=examDeck[examIndex];if(!card)return finishExam();$("examProgress").textContent=`Question ${examIndex+1} / ${examDeck.length}`;$("examBar").style.width=(examIndex/examDeck.length*100)+"%";$("examQuestion").textContent=card.q;const wrong=data.cards.filter(c=>c.id!==card.id).sort(()=>Math.random()-.5).slice(0,3).map(c=>c.a);const options=[card.a,...wrong].sort(()=>Math.random()-.5);$("examOptions").innerHTML=options.map((a,i)=>`<button class="exam-option" data-option="${i}">${esc(a)}</button>`).join("");$("examOptions").dataset.correct=options.indexOf(card.a);$("examNextBtn").disabled=true;$("examNextBtn").textContent=examIndex===examDeck.length-1?"Terminer l'examen":"Question suivante";document.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>{examSelected=Number(b.dataset.option);document.querySelectorAll("[data-option]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("examNextBtn").disabled=false;});}
$("examNextBtn").onclick=()=>{if(examSelected===null)return;if(examSelected===Number($("examOptions").dataset.correct))examScore++;examIndex++;examSelected=null;if(examIndex>=examDeck.length)finishExam();else renderExamQuestion();};
function finishExam(){clearInterval(examTimer);const pct=Math.round(examScore/Math.max(1,examDeck.length)*100),note=Math.round(pct*20/100);data.examHistory=data.examHistory||[];data.examHistory.push({score:note,correct:examScore,total:examDeck.length,date:new Date().toLocaleDateString("fr-FR")});data.examHistory=data.examHistory.slice(-20);$("examQuiz").classList.add("hidden");$("examResult").classList.remove("hidden");$("examResult").innerHTML=`<h2>Résultat : ${note}/20</h2><p>${examScore} bonne(s) réponse(s) sur ${examDeck.length} (${pct}%).</p><p>${pct>=80?"Excellent travail !":"Continue tes révisions, tu vas progresser."}</p><button id="examRetry" class="primary full">Recommencer</button><button id="examReturn" class="secondary full">Retour à l'accueil</button>`;if(!todayStats().exam){todayStats().exam=true;gainXP(Math.max(10,Math.round(pct)),"Examen blanc terminé");}else save();$("examRetry").onclick=()=>{$("examSetup").classList.remove("hidden");$("examResult").classList.add("hidden");};$("examReturn").onclick=()=>showPage("home");}
$("startExamBtn").onclick=startExam;
// Quiz rotatif: questions tirées des cartes du programme, avec correction et score.
let quizDeck=[],quizIndex=0,quizScore=0,quizSelected=null;
function makeQuizDeck(count){const bucket=Math.floor(Date.now()/refreshIntervalMs());if(data.quizCardsBucket!==bucket||!Array.isArray(data.quizCardsIds)||!data.quizCardsIds.length||!data.quizCardsIds.some(id=>data.cards.some(c=>c.id===id))){data.quizCardsIds=data.cards.slice().sort(()=>Math.random()-.5).slice(0,Math.min(15,data.cards.length)).map(c=>c.id);data.quizCardsBucket=bucket;save();}const pool=(data.quizCardsIds||[]).map(id=>data.cards.find(c=>c.id===id)).filter(Boolean);return pool.sort(()=>Math.random()-.5).slice(0,Math.min(count,pool.length));}
function startQuiz(){const n=Number($("quizLength").value)||10;quizDeck=makeQuizDeck(n);if(!quizDeck.length){toast("Ajoute des flashcards pour commencer");return;}quizIndex=0;quizScore=0;quizSelected=null;$("quizSetup").classList.add("hidden");$("quizResult").classList.add("hidden");$("quizGame").classList.remove("hidden");renderQuizQuestion();}
function renderQuizQuestion(){const c=quizDeck[quizIndex];if(!c)return finishQuiz();$("quizProgress").textContent=`Question ${quizIndex+1} / ${quizDeck.length}`;$("quizScore").textContent=`${quizScore} bonne(s)`;$("quizBar").style.width=(quizIndex/quizDeck.length*100)+"%";$("quizQuestion").textContent=c.q;const wrong=data.cards.filter(x=>x.id!==c.id).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.a);const options=[c.a,...wrong].sort(()=>Math.random()-.5);$("quizOptions").innerHTML=options.map((a,i)=>`<button class="exam-option" data-qoption="${i}">${esc(a)}</button>`).join("");$("quizOptions").dataset.correct=options.indexOf(c.a);$("quizNextBtn").disabled=true;$("quizNextBtn").textContent=quizIndex===quizDeck.length-1?"Terminer":"Suivant";document.querySelectorAll("[data-qoption]").forEach(b=>b.onclick=()=>{quizSelected=Number(b.dataset.qoption);document.querySelectorAll("[data-qoption]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("quizNextBtn").disabled=false;});}
$("quizNextBtn").onclick=()=>{if(quizSelected===null)return;if(quizSelected===Number($("quizOptions").dataset.correct))quizScore++;quizIndex++;quizSelected=null;if(quizIndex>=quizDeck.length)finishQuiz();else renderQuizQuestion();};
function finishQuiz(){const pct=Math.round(quizScore/Math.max(1,quizDeck.length)*100);$("quizGame").classList.add("hidden");$("quizResult").classList.remove("hidden");$("quizResult").innerHTML=`<h2>${quizScore}/${quizDeck.length} · ${pct}%</h2><p>${pct>=80?"Excellent, les notions sont solides !":"Continue, la répétition va t'aider."}</p><button id="quizRetry" class="primary full">Refaire un quiz</button><button id="quizBack" class="secondary full">Retour</button>`;if(data.quizDoneBucket!==Math.floor(Date.now()/refreshIntervalMs())){data.quizDoneBucket=Math.floor(Date.now()/refreshIntervalMs());gainXP(Math.max(10,Math.round(pct/2)),"Quiz terminé");}else save();$("quizRetry").onclick=()=>{$("quizSetup").classList.remove("hidden");$("quizResult").classList.add("hidden");startQuiz();};$("quizBack").onclick=()=>showPage("home");}
$("startQuizBtn").onclick=startQuiz;
function renderQuizCycle(){const bucket=Math.floor(Date.now()/refreshIntervalMs()),next=new Date((bucket+1)*refreshIntervalMs());if($("quizCycleInfo"))$("quizCycleInfo").textContent=`Quiz renouvelé automatiquement toutes les ${data.challengeRefreshHours||24} h · prochaine rotation ${next.toLocaleString("fr-FR")}`;}
// Petite console Python pédagogique, interprétation limitée et sans eval/Function.
const codeExercises=[
 {title:"1 · Variables et affichage",prompt:"Crée une variable nom contenant 'Jim' puis affiche-la avec print().",starter:"nom = \"Jim\"\nprint(nom)",expected:"Jim",tests:["nom","print"]},
 {title:"2 · Calcul",prompt:"Crée prix = 12 et quantite = 3, puis affiche leur produit.",starter:"prix = 12\nquantite = 3\nprint(prix * quantite)",expected:"36",tests:["prix","quantite","print"]},
 {title:"3 · Condition",prompt:"Crée age = 18 puis affiche 'majeur' si age >= 18 (tu peux écrire directement la condition et le print attendu).",starter:"age = 18\nif age >= 18:\n    print('majeur')",expected:"majeur",tests:["age","if","print"]},
 {title:"4 · Boucle",prompt:"Affiche les nombres 1, 2 et 3, chacun sur sa ligne, avec une boucle for.",starter:"for i in range(1, 4):\n    print(i)",expected:"1\n2\n3",tests:["for","range","print"]},
 {title:"5 · Liste",prompt:"Crée une liste fruits contenant pomme et banane, puis affiche sa longueur.",starter:"fruits = ['pomme', 'banane']\nprint(len(fruits))",expected:"2",tests:["fruits","len","print"]}
];
function codeSelectFill(){const sel=$("codeChallengeSelect");sel.innerHTML=codeExercises.map((e,i)=>`<option value="${i}">${(data.codeCompleted||[]).includes(i)?"✓ ":""}${esc(e.title)}</option>`).join("");loadCodeExercise(0);}
function loadCodeExercise(i){const e=codeExercises[Number(i)];if(!e)return;$("codeChallengeTitle").textContent=e.title;$("codeChallengePrompt").textContent=e.prompt;$("codeEditor").value=e.starter;$("codeConsole").textContent="Console prête. Clique sur Exécuter.";$("codeFeedback").textContent="";}
function arithmetic(expr,vars){const tokens=expr.match(/\d+(?:\.\d+)?|[A-Za-z_][A-Za-z0-9_]*|[()+\-*/%]/g)||[];if(tokens.join("")!==expr.replace(/\s/g,""))return null;let i=0;function factor(){const t=tokens[i++];if(t==="+")return factor();if(t==="-")return -factor();if(t==="("){const v=expression();if(tokens[i++]!==")")throw Error();return v;}if(/^\d/.test(t||""))return Number(t);if(t&&Object.prototype.hasOwnProperty.call(vars,t)&&typeof vars[t]==="number")return vars[t];throw Error();}function term(){let v=factor();while(tokens[i]==="*"||tokens[i]==="/"||tokens[i]==="%"){const op=tokens[i++],r=factor();v=op==="*"?v*r:op==="/"?v/r:v%r;}return v;}function expression(){let v=term();while(tokens[i]==="+"||tokens[i]==="-"){const op=tokens[i++],r=term();v=op==="+"?v+r:v-r;}return v;}try{const v=expression();return i===tokens.length&&Number.isFinite(v)?v:null;}catch{return null;}}
function safeEvalSimple(expr,vars){expr=expr.trim();if((expr.startsWith('"')&&expr.endsWith('"'))||(expr.startsWith("'")&&expr.endsWith("'")))return expr.slice(1,-1);if(Object.prototype.hasOwnProperty.call(vars,expr))return vars[expr];const n=arithmetic(expr,vars);return n===null?"[expression non prise en charge]":n;}
function runMiniPython(source){const lines=source.split(/\r?\n/),vars={},out=[];function runLine(line){line=line.trim();if(!line||line.startsWith("#"))return;if(line.startsWith("print(")&&line.endsWith(")")){const e=line.slice(6,-1).trim();if(e.startsWith("len(")&&e.endsWith(")")){const v=vars[e.slice(4,-1).trim()];out.push(Array.isArray(v)?String(v.length):String(v?.length??"[len non pris en charge]"));}else out.push(String(safeEvalSimple(e,vars)));return;}const a=line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/);if(a){const rhs=a[2].trim();if(rhs.startsWith("[")&&rhs.endsWith("]")){vars[a[1]]=rhs.slice(1,-1).split(",").map(x=>safeEvalSimple(x,vars));}else vars[a[1]]=safeEvalSimple(rhs,vars);return;}out.push("[ligne non reconnue]");}
for(let i=0;i<lines.length;i++){const raw=lines[i],line=raw.trim();if(!line||line.startsWith("#"))continue;const loop=line.match(/^for\s+(\w+)\s+in\s+range\((\d+)(?:,\s*(\d+))?\)\s*:\s*$/);if(loop){let j=i+1;while(j<lines.length&&(/^\s+/.test(lines[j])||!lines[j].trim()))j++;const body=lines.slice(i+1,j).filter(x=>x.trim()).map(x=>x.trim());const start=loop[3]===undefined?0:Number(loop[2]),stop=loop[3]===undefined?Number(loop[2]):Number(loop[3]);if(body.length>0&&stop-start<=100){for(let n=start;n<stop;n++){vars[loop[1]]=n;body.forEach(runLine);}}else out.push("[boucle non prise en charge ou trop longue]");i=j-1;continue;}const cond=line.match(/^if\s+(\w+)\s*(==|>=|<=|>|<)\s*([\w.'"-]+)\s*:\s*$/);if(cond){let j=i+1;while(j<lines.length&&(/^\s+/.test(lines[j])||!lines[j].trim()))j++;const lhs=vars[cond[1]],rhs=safeEvalSimple(cond[3],vars),op=cond[2],pass=op==="=="?lhs===rhs:op===">="?lhs>=rhs:op==="<="?lhs<=rhs:op===">"?lhs>rhs:lhs<rhs;if(pass)lines.slice(i+1,j).filter(x=>x.trim()).map(x=>x.trim()).forEach(runLine);i=j-1;continue;}runLine(line);}return out.join("\n");}
function runCode(){const output=runMiniPython($("codeEditor").value);$("codeConsole").textContent=output||"(aucune sortie)";return output;}
$("runCodeBtn").onclick=runCode;
$("checkCodeBtn").onclick=()=>{const i=Number($("codeChallengeSelect").value),ex=codeExercises[i],output=runCode();const code=$("codeEditor").value.toLowerCase();const pass=output.trim()===ex.expected&&ex.tests.every(t=>code.includes(t));$("codeFeedback").textContent=pass?"✓ Challenge réussi ! +40 XP":"Pas encore validé : sortie attendue ou éléments du code manquants.";$("codeFeedback").className=pass?"success-feedback":"error";if(pass){data.codeCompleted=data.codeCompleted||[];if(!data.codeCompleted.includes(i)){data.codeCompleted.push(i);gainXP(40,"Challenge code terminé");}else save();}};
$("codeChallengeSelect").onchange=()=>loadCodeExercise($("codeChallengeSelect").value);codeSelectFill();
$("refreshHours").onchange=()=>{data.challengeRefreshHours=Number($("refreshHours").value)||24;data.challengeBucket=null;data.completedChallenges=[];data.quizDoneBucket=null;data.quizCardsBucket=null;save();renderCTF();renderQuizCycle();toast("Renouvellement mis à jour");};
if(data.challengeRefreshHours&&$("refreshHours"))$("refreshHours").value=String(data.challengeRefreshHours);renderQuizCycle();

$("editProfileBtn").onclick=()=>{$("newProfileName").value=data.profileName||"";openDialog("profileDialog");};
$("saveProfileBtn").onclick=e=>{e.preventDefault();const n=$("newProfileName").value.trim();if(!n)return;data.profileName=n;save();renderGame();closeDialog("profileDialog");toast("Profil mis à jour");};
$("settingsShortcut").onclick=()=>showPage("settings");
document.querySelectorAll(".quick-card").forEach(b=>b.onclick=()=>showPage(b.dataset.tab));
// XP per successful review, daily review tracking, creation bonuses
const originalGrade=grade;grade=function(known){const card=reviewDeck[reviewIndex];originalGrade(known);if(card){todayStats().reviews++;gainXP(10,"Flashcard révisée");if(todayStats().reviews===10)gainXP(30,"Mission quotidienne terminée");save();renderGame();}};
const originalSaveCardHandler=$("saveCardBtn").onclick;$("saveCardBtn").onclick=e=>{const valid=$("newQuestion").value.trim()&&$("newAnswer").value.trim();originalSaveCardHandler(e);if(valid){todayStats().created++;gainXP(5,"Flashcard créée");if(todayStats().created===3)gainXP(25,"Mission création terminée");renderGame();}};
const originalShowPage=showPage;showPage=function(name){originalShowPage(name);if(name==="ctf")renderCTF();if(name==="lab")renderLab();if(name==="code")codeSelectFill();if(name==="quiz")renderQuizCycle();if(name==="profile")renderGame();if(name==="exam"){$("examSetup").classList.remove("hidden");$("examQuiz").classList.add("hidden");$("examResult").classList.add("hidden");}};
renderGame();
// Cyber LAB: subnet calculator, searchable command reference and Pomodoro timer.
const commands=[
 {os:"Linux",cmd:"pwd",desc:"Afficher le répertoire courant"},{os:"Linux",cmd:"ls -la",desc:"Lister fichiers, détails et fichiers cachés"},{os:"Linux",cmd:"cd /chemin",desc:"Changer de répertoire"},{os:"Linux",cmd:"mkdir dossier",desc:"Créer un dossier"},{os:"Linux",cmd:"cp source destination",desc:"Copier un fichier"},{os:"Linux",cmd:"mv source destination",desc:"Déplacer ou renommer"},{os:"Linux",cmd:"rm -i fichier",desc:"Supprimer avec confirmation"},{os:"Linux",cmd:"chmod 640 fichier",desc:"Modifier les permissions"},{os:"Linux",cmd:"grep -n 'texte' fichier",desc:"Rechercher un texte dans un fichier"},{os:"Linux",cmd:"ip addr",desc:"Afficher les interfaces et adresses IP"},{os:"Linux",cmd:"ping -c 4 hôte",desc:"Tester la connectivité"},{os:"Linux",cmd:"ss -tulpn",desc:"Afficher les sockets et ports en écoute"},{os:"Windows",cmd:"ipconfig /all",desc:"Afficher la configuration IP détaillée"},{os:"Windows",cmd:"ping hôte",desc:"Tester la connectivité"},{os:"Windows",cmd:"tracert hôte",desc:"Tracer le chemin réseau"},{os:"Windows",cmd:"nslookup domaine",desc:"Interroger le DNS"},{os:"Git",cmd:"git status",desc:"Voir les modifications du dépôt"},{os:"Git",cmd:"git add .",desc:"Préparer les changements"},{os:"Git",cmd:"git commit -m 'message'",desc:"Créer un commit"},{os:"Git",cmd:"git pull",desc:"Récupérer les changements distants"},{os:"Git",cmd:"git push",desc:"Envoyer les commits"}
];
function ipv4Calc(){const ip=$("ipInput").value.trim(),prefix=Number($("cidrInput").value);const parts=ip.split(".");if(parts.length!==4||parts.some(x=>!/^\d+$/.test(x)||Number(x)>255)||prefix<0||prefix>32||!Number.isInteger(prefix)){ $("ipResults").innerHTML='<p class="error">Adresse IPv4 ou préfixe invalide.</p>';return; }const n=parts.reduce((v,x)=>(v*256+Number(x))>>>0,0);const mask=prefix===0?0:(0xffffffff<<(32-prefix))>>>0;const network=(n&mask)>>>0,broadcast=(network|(~mask>>>0))>>>0;const toIP=v=>[(v>>>24)&255,(v>>>16)&255,(v>>>8)&255,v&255].join(".");const hosts=prefix>=31?Math.pow(2,32-prefix):Math.pow(2,32-prefix)-2;const first=prefix>=31?network:network+1,last=prefix>=31?broadcast:broadcast-1;$("ipResults").innerHTML=`<div class="ip-grid"><div><small>Adresse réseau</small><b>${toIP(network)}/${prefix}</b></div><div><small>Broadcast</small><b>${toIP(broadcast)}</b></div><div><small>Première adresse hôte</small><b>${toIP(first)}</b></div><div><small>Dernière adresse hôte</small><b>${toIP(last)}</b></div><div><small>Masque</small><b>${toIP(mask)}</b></div><div><small>Hôtes utilisables</small><b>${hosts.toLocaleString("fr-FR")}</b></div></div>`;}
function renderCommands(){const q=( $("commandSearch")?.value||"").toLowerCase();const list=commands.filter(x=>(x.cmd+" "+x.desc+" "+x.os).toLowerCase().includes(q));$("commandList").innerHTML=list.map((x,i)=>`<div class="command-row"><div><span class="command-tag">${x.os}</span><code>${esc(x.cmd)}</code><small>${esc(x.desc)}</small></div><button class="copy-command" data-copy="${i}" title="Copier">⧉</button></div>`).join("")||'<p class="muted">Aucune commande trouvée.</p>';document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{const item=list[Number(b.dataset.copy)];try{await navigator.clipboard.writeText(item.cmd);toast("Commande copiée !")}catch{toast("Copie non disponible sur ce navigateur")}});}
function renderLab(){if(!$("commandList"))return;renderCommands();if($("ipResults").innerHTML==="")ipv4Calc();}
$("calcIpBtn").onclick=ipv4Calc;$("commandSearch").oninput=renderCommands;
let pomodoroRemaining=25*60,pomodoroInterval=null,pomodoroBreak=false;function updatePomodoro(){const m=Math.floor(pomodoroRemaining/60),sec=pomodoroRemaining%60;$("pomodoroTime").textContent=`${String(m).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;$("pomodoroLabel").textContent=pomodoroBreak?"Pause courte":"Session de concentration";}
$("pomodoroStart").onclick=()=>{if(pomodoroInterval){clearInterval(pomodoroInterval);pomodoroInterval=null;$("pomodoroStart").textContent="Reprendre";return;}$("pomodoroStart").textContent="Pause";pomodoroInterval=setInterval(()=>{pomodoroRemaining--;updatePomodoro();if(pomodoroRemaining<=0){clearInterval(pomodoroInterval);pomodoroInterval=null;pomodoroBreak=!pomodoroBreak;pomodoroRemaining=pomodoroBreak?5*60:25*60;$("pomodoroStart").textContent="Démarrer";updatePomodoro();toast(pomodoroBreak?"Session terminée ! Pause de 5 minutes.":"Pause terminée ! Reprends ton focus.");if(pomodoroBreak)gainXP(10,"Session focus terminée");}},1000);};
$("pomodoroReset").onclick=()=>{clearInterval(pomodoroInterval);pomodoroInterval=null;pomodoroBreak=false;pomodoroRemaining=25*60;$("pomodoroStart").textContent="Démarrer";updatePomodoro();};updatePomodoro();

if(!data.profileName)setTimeout(()=>openDialog("profileDialog"),450);
