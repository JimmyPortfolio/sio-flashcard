const $ = id => document.getElementById(id);
const STORE_KEY = "sioflash-private-v1";
const initialSubjects = [
 {id:"cyber",name:"Cybersécurité",emoji:"🔐"},
 {id:"reseaux",name:"Réseaux",emoji:"🌐"},
 {id:"systemes",name:"Systèmes",emoji:"🖥️"},
 {id:"dev",name:"Développement B1",emoji:"💻"},
 {id:"cejm",name:"CEJM",emoji:"⚖️"},
 {id:"anglais",name:"Anglais informatique",emoji:"🇬🇧"},
 {id:"maths",name:"Mathématiques",emoji:"🔢"}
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
 ]
};
let data = loadData(), currentSubject = null, reviewDeck = [], reviewIndex = 0, revealed = false;
function freshData(){
 const subjects = structuredClone(initialSubjects);
 const cards = [];
 subjects.forEach(s => (starter[s.id]||[]).forEach(([q,a])=>cards.push({id:crypto.randomUUID(),subjectId:s.id,q,a,fav:false,known:0,reviewed:0,lastKnown:null})));
 return {subjects,cards,theme:"dark",pinHash:null,totalReviews:0};
}
function loadData(){try{const d=JSON.parse(localStorage.getItem(STORE_KEY));if(d&&d.subjects&&d.cards)return d;}catch(e){}return freshData();}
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
$("pinSetupBtn").onclick=()=>openDialog("pinDialog");
$("savePinBtn").onclick=e=>{e.preventDefault();const p=$("newPin").value,p2=$("confirmPin").value;if(!/^\d{4,6}$/.test(p)){toast("Le PIN doit contenir 4 à 6 chiffres");return;}if(p!==p2){toast("Les deux codes ne correspondent pas");return;}data.pinHash=btoa(p);save();$("pinForm").reset();closeDialog("pinDialog");toast("Verrouillage activé");};
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="sio-flash-sauvegarde.json";a.click();URL.revokeObjectURL(url);toast("Sauvegarde exportée");};
$("importInput").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const imported=JSON.parse(await f.text());if(!imported.subjects||!imported.cards)throw Error();data=imported;save();applyTheme();renderSubjects();toast("Sauvegarde importée");}catch(err){toast("Fichier de sauvegarde invalide");}e.target.value="";};
$("resetBtn").onclick=()=>{if(confirm("Supprimer toutes tes cartes, matières et statistiques ? Cette action est définitive.")){data=freshData();save();applyTheme();renderSubjects();toast("Données réinitialisées");}};
function checkLock(){
 if(!data.pinHash)return;
 $("app").classList.add("hidden");$("lockScreen").classList.remove("hidden");
 $("unlockBtn").onclick=()=>{if(btoa($("pinInput").value)===data.pinHash){$("lockScreen").classList.add("hidden");$("app").classList.remove("hidden");$("pinError").textContent="";$("pinInput").value="";}else{$("pinError").textContent="Code incorrect. Réessaie.";$("pinInput").value="";}};
}
applyTheme();renderSubjects();renderStats();checkLock();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
