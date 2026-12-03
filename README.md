<p align="center">
  <img src="ui/logo.png" alt="Lagon" width="120">
</p>

# Lagon — Dynamic Island pour Windows

Une île vivante en haut de l'écran : musique et vidéos, notifications, état de Claude Code, boutons de lancement rapide personnalisables.


https://github.com/user-attachments/assets/539b8bbf-5c10-470e-85fd-9d759cafb408


<p align="center">
  <img src="docs/media/lagon-demo.gif" alt="Démo de Lagon : musique, presse-papiers, mail, autorisation Claude Code, réglages" width="860">
</p>

<p align="center">
  <a href="https://evanm0810.com">Essayer la démo dans ton navigateur</a> · <a href="docs/media/lagon-demo.mp4">Version vidéo (MP4)</a>
</p>

## Fonctions principales

- **Musique et vidéos** : titre, pochette, barre de progression, contrôle du lecteur (Spotify et autres).
- **Claude Code** : voit quand Claude travaille, attend ou a fini, et **accepte ou refuse ses demandes d'autorisation depuis l'île**.
- **Notifications** : affichées normalement, avec un mode discret dans les navigateurs.
- **Gmail** : codes de vérification et notifications.
- **Boutons de lancement rapide** : jusqu'à 5 applications ou sites, avec une banque d'icônes et des couleurs personnalisables.
- **Ma musique** : ouvre le lecteur de ton choix (Spotify, Deezer, Apple Music ou autre).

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
