SIO FLASH - ACTIVATION DU MODE COMPTE SECURISE (SUPABASE)
======================================================
Cette version ajoute une intégration Supabase optionnelle. Elle ne devient pas
fonctionnelle avant configuration de votre propre projet Supabase. GitHub Pages
reste un hébergeur statique : l'authentification et les règles de données sont
exécutées par Supabase.

1) Crée un projet Supabase et conserve les identifiants du projet.
2) Dans Supabase > SQL Editor, exécute supabase-schema.sql.
3) Dans Authentication > Providers, active Email. Configure la confirmation email
   (recommandée) et les limites anti-abus dans les paramètres Auth.
4) Dans Authentication > URL Configuration, ajoute l'URL de GitHub Pages comme
   Site URL et redirect URL autorisée.
5) Ouvre supabase-config.js. Renseigne seulement :
   - URL du projet (https://...supabase.co)
   - publishable key / anon key du projet
   N'ajoute JAMAIS la service_role key, un mot de passe, ou une clé secrète.
6) Après inscription, confirme l'adresse email si elle est demandée.
7) Pour te promouvoir administrateur, utilise SQL Editor et remplace l'adresse :
   update public.profiles set role='admin'
   where id=(select id from auth.users where email='TON_EMAIL');
   Exécute cette requête uniquement pour ton propre compte de confiance.
8) Teste avec deux comptes : chacun ne doit accéder qu'à sa propre ligne user_data.
   Vérifie les politiques RLS et le Security Advisor de Supabase.

FONCTIONS AJOUTEES
- Inscription email/mot de passe et connexion/déconnexion Supabase Auth.
- Session gérée par Supabase Auth.
- Synchronisation de l'état local (après suppression du hash PIN/mot de passe local).
- Restauration d'une sauvegarde cloud après confirmation.
- Console admin visible uniquement si le rôle admin est retourné par la DB.
- Comptage des profils depuis la console admin, filtré par RLS.

LIMITES / A FAIRE AVANT PUBLIC
- Le panel admin est volontairement minimal (console de statut et nombre de profils),
  pas une interface de gestion complète des utilisateurs.
- Les permissions doivent être vérifiées côté DB (RLS), jamais seulement par UI.
- Cette intégration n'a pas été testée contre un projet Supabase réel; il faut la
  configurer puis vérifier signup, email confirmation, sessions, sync et RLS.
- Les XP, scores, CTF et examens sont encore calculés côté navigateur et peuvent
  être falsifiés. Ne les traite pas comme données fiables pour un classement public.
- Le verrou PIN/mot de passe local est un verrouillage de confort, pas une sécurité
  d'authentification. Un hash local peut être extrait ou contourné.
- Supabase MFA peut être activée dans Auth si le projet et les besoins le permettent.
- Vérifie les réglages de confirmation email, expiration OTP, rate limits, SSL,
  restrictions réseau adaptées et Security Advisor avant mise en production.
