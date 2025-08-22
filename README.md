## Password Generator (React + TypeScript + Vite + Tailwind CSS)

A fast, accessible password generator built with React 19, TypeScript, Vite 7, and Tailwind CSS v4. Generate secure passwords with configurable length, numeric digits, and special characters. Copy to clipboard in one click.

### Features
- **Adjustable length**: slider from 6–16 characters
- **Include numbers**: toggle digits on/off
- **Include special characters**: toggle symbols on/off
- **One-click copy**: copy the generated password to the clipboard
- **Instant preview**: password updates live as options change

### Tech Stack
- **React 19** with **TypeScript**
- **Vite 7** for fast dev/build
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- ESLint with TypeScript and React plugins

### Getting Started
Prerequisites: Node.js 18+ and npm.

1. Install dependencies:
```bash
npm install
```
2. Start the dev server:
```bash
npm run dev
```
3. Open the URL shown in the terminal (typically `http://localhost:5173`).

### Available Scripts
- `npm run dev`: start Vite dev server with HMR
- `npm run build`: type-check and build for production
- `npm run preview`: preview the production build locally
- `npm run lint`: run ESLint

### Usage
In the app UI:
- Use the length slider to set the desired length (6–16)
- Check “Numbers” to include digits 0–9
- Check “Characters” to include special characters like `!@#$%^&*-_+=[]{}~```
- Click “Copy” to copy the current password to the clipboard

### Project Structure (relevant files)
```text
Password-Generator/
  index.html
  package.json
  vite.config.ts
  src/
    main.tsx
    App.tsx
    App.css
    index.css
```

### How It Works
The component in `src/App.tsx` uses React state to track options (length, numbers, special characters). A memoized generator builds a character set and produces a random password whenever options change. The password is displayed in a read-only input with a button that uses the Clipboard API to copy the value.

### Notes
- The generator uses `Math.random()` which is adequate for casual use. For cryptographic-grade randomness, consider using `crypto.getRandomValues` with a secure algorithm.
- Tailwind v4 is configured via the Vite plugin in `vite.config.ts`.

### License
This project is provided as-is for learning and personal use. Add a license if you plan to distribute.
