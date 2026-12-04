# Politique de confidentialité — Lagon

*Dernière mise à jour : 3 décembre 2026*

Lagon est une application de bureau personnelle qui tourne entièrement sur ton PC. **Elle ne collecte, ne reçoit et ne stocke aucune de tes données.** Pas de compte, pas de statistiques, pas de télémétrie, pas de serveur du projet.

## Ce qui reste sur ton PC

Les réglages, le journal, les caches et les outils téléchargés sont dans `%USERPROFILE%\.dynamicisland`. Les mots de passe et jetons que tu saisis (mot de passe d'application Gmail, jetons Spotify et Discord) sont chiffrés avec DPAPI de Windows : seule ta session Windows peut les lire. Pour tout effacer, supprime l'exe et ce dossier.

Pour les autorisations de Claude Code, Lagon échange avec Claude Code par de simples fichiers dans `%USERPROFILE%\.dynamicisland` (sessions, demandes d'autorisation). Rien n'est envoyé sur Internet.

## Services contactés

Lagon ne contacte un service que lorsque tu utilises la fonction qui en a besoin, toujours **directement depuis ton PC**. Chaque service a sa propre politique de confidentialité.

| Fonction | Service | Ce qui est envoyé |
|---|---|---|
| Codes Gmail | Google (`imap.gmail.com`) | Ton adresse Gmail et ton mot de passe d'application, pour lire les nouveaux mails. Les mails ne sont jamais modifiés ni marqués comme lus. |
| Paroles synchronisées | [LRCLIB](https://lrclib.net) | Titre, artiste, album et durée du morceau en cours |
| Volume Spotify | Spotify (`accounts.spotify.com`, `api.spotify.com`) | Connexion à ton compte Spotify (OAuth), puis commandes de volume et de lecture |
| Vocal Discord | Discord et l'application Discord sur ton PC | Connexion avec ta propre application développeur Discord (OAuth) ; les avatars viennent du CDN de Discord |
| Détection de jeux | Discord | Téléchargement de la liste publique des jeux détectables (aucune donnée personnelle) |
| Icônes d'applications | Apple (`itunes.apple.com`) | Le nom de l'application qui a envoyé une notification, pour trouver son icône |
| Téléchargements | Le site du lien collé, [Deezer](https://developers.deezer.com), GitHub (yt-dlp, ffmpeg, Deno) | Le lien collé ; titres et artistes pour les liens de musique. Si tu actives **Cookies du navigateur** (désactivé par défaut), yt-dlp lit ces cookies sur ton PC au moment du téléchargement ; Lagon ne les copie ni ne les garde. |
| Envoi vers le téléphone | [LocalSend](https://localsend.org) | Le fichier choisi, uniquement via ton Wi-Fi local |
| Coach LoL | API locale de Riot, [OP.GG](https://op.gg), Data Dragon | Noms de champions et rôle, pour récupérer builds et conseils |
| Claude Code | Anthropic (`api.anthropic.com`), seulement si tu utilises cette fonction | Ta demande de quota d'utilisation, avec ta connexion locale à Claude Code (lue en mémoire, jamais enregistrée) |
| Animations météo | [Open-Meteo](https://open-meteo.com) (`geocoding-api.open-meteo.com`, `api.open-meteo.com`) | Désactivées par défaut. Si tu actives la fonction : le nom de ville que tu cherches, puis les coordonnées de la ville choisie (arrondies à 1 km) toutes les 30 min environ, pour connaître le temps qu'il fait. Aucune position GPS n'est utilisée. |
| Cartes d'accueil « Météo du jour » | [Open-Meteo](https://open-meteo.com) (`api.open-meteo.com`) | Désactivée par défaut. Si tu actives la carte : les coordonnées arrondies de ta ville, environ toutes les 15 minutes quand l'île est ouverte. Rien d'autre. |
| Carte d'accueil « Bitcoin » | [CoinGecko](https://www.coingecko.com) (`api.coingecko.com`) | Désactivée par défaut. Si tu actives la carte : une requête publique du cours du bitcoin en euros, toutes les 5 minutes. Aucune donnée personnelle n'est envoyée (comme pour toute requête web, ton adresse IP est vue par le service). |
| Mises à jour | GitHub (`api.github.com`, `github.com`) | Au plus une fois par jour, au démarrage : une requête pour connaître le numéro de la dernière version. Rien sur toi n'est envoyé. Désactivable dans *Réglages → Général → Mises à jour automatiques*. |

Les notifications de Windows et de ton iPhone (via Mobile connecté) sont lues sur ton PC et affichées dans l'île ; elles ne sont envoyées nulle part.

## Contact

Une question : ouvre une *issue* sur https://github.com/EvanM0810/Lagon---Dynamic-island-for-windows/issues.

---

Lagon est basé sur [WowIsland](https://github.com/Belius303/wowisland) de Belius303 (licence MIT). Ce document est une adaptation de sa politique de confidentialité.
