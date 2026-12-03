# Heartline Diary

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://heartline-diary.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8167dbc2-a91f-4d41-9b37-0d6d751d475a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Android Studio

The Android Studio project is included in `android/`. Install Android Studio with its Android SDK, sync the offline app bundle, and open the project:

```sh
npm install
npm run android:setup
npm run android:open
```

`android:setup` builds and copies the offline web app into `android/`. After changing the app, run `npm run android:sync` to refresh the native project before opening it again.
