# Privacy Pocket

**Simple tools. Private by design.**

Privacy Pocket is a collection of useful everyday tools designed to work locally on your Android device, with a focus on privacy, transparency, and control.

## Features

- **Password Generator** — Generate strong random passwords.
- **SHA-256 Calculator** — Calculate SHA-256 hashes locally.
- **Base64 Encoder / Decoder** — Encode and decode text, including Unicode.
- **URL Encoder / Decoder** — Encode and decode URL components.
- **Link Privacy Inspector** — Remove tracking parameters from URLs.
- **QR Privacy Preview** — Scan QR codes and inspect their contents before opening links.
- **App Inventory** — View installed apps and export an offline inventory.
- **Privacy Overview** — Understand Android permissions and their privacy implications.
- **Digital Wellbeing** — Review app usage, explore historical usage charts, set daily app limits, and monitor usage countdowns.

## Privacy

- Offline-first functionality.
- No user accounts.
- No advertisements.
- No analytics or tracking.
- No unnecessary network access.
- Processing happens locally on the device.

Some features require Android permissions or special access, such as Camera, Usage Access, or Accessibility access. These are used only for their respective features and are configured by the user.

## Technology

- HTML, CSS and JavaScript
- Capacitor
- Java and Android SDK
- Web Crypto API

## Building

Requirements: Node.js, npm, Java Development Kit, and Android SDK.

```bash
npm install
npx cap sync android
cd android
./gradlew assembleDebug
```

Alternatively, run the project's build script from the root directory:

```bash
./build.sh
```

## Application ID

`io.github.immodest0178.privacypocket`

## Licence

Copyright (C) 2026 Thal'

Licensed under GNU General Public License v3.0 or later.

See [LICENSE](LICENSE) for details.

## Creator

Created and maintained by **Thal'**.
