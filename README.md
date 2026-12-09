# Monke Rox

A multiplayer phone game for Android: earn shiny rox in 33 minigames, collect 166 cosmetics, trade and auction with other players, chat in the Hangout.

Unofficial fan-made game. Not affiliated with Gorilla Tag or Another Axiom.

## Download

Get the newest **MonkeRox.apk** from the [Releases page](../../releases/latest). On your Android phone, open the file and allow "Install unknown apps" if asked. New versions install over the old one; your account and items are saved online.

## One-time Firebase setup (developer only)

1. Firebase console → **Firestore Database → Rules**. Replace everything with the contents of `firestore.rules` and click **Publish**.
2. Install the app and create your account **first**, named **Plain**. The first account named Plain becomes the developer and gets the DEV badge and the Dev menu. Nobody can take it after that.
3. To check, open Firestore Database → Data → `config` → `admins`: it lists your account ID.

## How the APK gets built

Every push to `main` runs `.github/workflows/build-apk.yml` on GitHub, which bundles the game (`npm run build`), wraps it with Capacitor and publishes `MonkeRox.apk` as a new release. You can also run it by hand from the **Actions** tab → Build Monke Rox APK → Run workflow.

## Project layout

- `src/game.js`: the game. `src/fb.js`: Firebase connection (accounts, data, Hangout chat). `src/index.html`: page and styles.
- `android/`: the Android app wrapper (Capacitor).
- `firestore.rules`: who can read and change what in the database.
- `android/app/monke.keystore`: the key the APK is signed with, so updates install over each other. Before publishing on the Google Play Store, make a private release key instead.
