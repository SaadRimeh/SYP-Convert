# SYP-Convert

A small Expo React Native app (TypeScript) located in `app/`, with assets in `assets/`.

## Project Overview

- **Framework:** Expo / React Native
- **Language:** TypeScript
- **Structure:**
  - `app/` — application entry points and screens
  - `assets/` — images and static assets
  - `app.json`, `eas.json`, `package.json`, `tsconfig.json` — project config

## Requirements

- Node.js (LTS) and npm or Yarn
- Expo CLI (`npm install -g expo-cli`) or use `npx expo`
- (Optional) EAS CLI for builds: `npm install -g eas-cli`

## Setup

1. Install dependencies:

```bash
npm install
# or
# yarn
```

2. Start the Metro bundler / Expo dev server:

```bash
npx expo start
```

3. Run on a simulator or device:

- Press `a` to open Android emulator
- Press `i` to open iOS simulator (macOS only)
- Or scan the QR code with the Expo Go app on your device

## Building

- For managed workflow builds using EAS:

```bash
eas build --platform android
eas build --platform ios
```

Refer to `eas.json` for build configuration.

## Contributing

- Open an issue for bugs or feature requests
- Create a branch, add changes, and open a pull request

## License

This project is provided as-is. Add a license if you intend to publish.
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
