# Barcode Reader

A React Native (Expo) app that reads EAN barcodes using the phone's camera and displays the barcode number on screen.

## Features

- Requests camera permission from the user
- Scans EAN-13 and EAN-8 barcodes with the back camera
- Displays the scanned barcode in number format
- "Scan again" button to scan a new barcode

## Technologies

- React Native + Expo
- TypeScript
- [expo-camera](https://docs.expo.dev/versions/latest/sdk/camera/)

## Running the app

```bash
npm install
npx expo start
```

Open the app in Expo Go or press `a` to launch it on an Android emulator.