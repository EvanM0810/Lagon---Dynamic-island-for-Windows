<p align="center">
  <img src="ui/logo.png" alt="Lagon" width="120">
</p>

# Lagon — Dynamic Island pour Windows

Une île vivante en haut de l'écran : musique et vidéos, notifications, état de Claude Code, boutons de lancement rapide personnalisables.


https://github.com/user-attachments/assets/539b8bbf-5c10-470e-85fd-9d759cafb408


<p align="center">
  <a href="https://lagon.evanm0810.com">Essayer la démo dans ton navigateur</a>
</p>

## Fonctions principales

- **Musique et vidéos** : titre, pochette, barre de progression, contrôle du lecteur (Spotify et autres).
- **Claude Code** : voit quand Claude travaille, attend ou a fini, et **accepte ou refuse ses demandes d'autorisation depuis l'île**.
- **Notifications** : affichées normalement, avec un mode discret dans les navigateurs.
- **Gmail** : codes de vérification et notifications.
- **Boutons de lancement rapide** : jusqu'à 5 applications ou sites, avec une banque d'icônes et des couleurs personnalisables.
- **Ma musique** : ouvre le lecteur de ton choix (Spotify, Deezer, Apple Music ou autre).
- **Outils** : presse-papiers, minuteur, volume, captures d'écran (zone ou plein écran, avec lecture du texte et des QR codes) et téléchargements.
- **Personnalisation** : couleur de l'île, police et couleur de l'heure, fond personnalisé (image ou GIF).
- **Animations** : fêtes (Pâques, Saint-Valentin, Fête de la musique, Fête nationale, Halloween, Noël) et météo de ta ville (Open-Meteo), jouées de temps en temps quand l'île n'affiche que l'heure.

## Installer

Télécharge `Lagon.exe` dans la [dernière Release](https://github.com/EvanM0810/Lagon---Dynamic-island-for-windows/releases/latest), vérifie son SHA-256 avec `Lagon.exe.sha256`, puis lance-le. Windows peut afficher un avertissement SmartScreen : l'application n'est pas signée.

## Compiler

Windows 10/11, [Rust](https://rustup.rs) et les outils de build C++ de Visual Studio :

```powershell
cargo build --release --locked
.\target\release\dynamic-island.exe
```

Pour les autorisations Claude Code depuis l'île :

```powershell
node hooks\installer-hooks.js --autorisations
```

Puis ouvre une nouvelle session Claude Code.

## Origine et licence

Lagon est un fork personnel de [WowIsland](https://github.com/Belius303/wowisland) de Belius303 (licence MIT), écrit en Rust + Tauri v2. Le texte de la licence est dans [LICENSE](LICENSE).
