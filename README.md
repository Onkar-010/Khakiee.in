# Khakiee.in

A modern artist and music portfolio website for **Khakiee**, built to showcase music releases, producer projects, creative work, artist information, services, and contact details.

- **Live website:** https://khakiee.in
- **Repository:** https://github.com/Onkar-010/Khakiee.in

## Overview

Khakiee.in is a responsive portfolio experience with dedicated sections for:

- **Hero** — artist introduction and visual identity.
- **Featured Music** — selected tracks and releases.
- **Producer Projects** — production and collaboration work.
- **Khakiee Funk** — the Khakiee Funk archive and related content.
- **Credits** — collaborators and project credits.
- **About** — artist profile and background.
- **Services** — creative and music-related services.
- **Contact** — contact and social links.
- **Music Player and Track Modal** — music playback and track details.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 15 | React framework and application routing |
| React 19 | Component-based user interface |
| TypeScript | Type-safe application code |
| Tailwind CSS 4 | Styling and responsive layouts |
| Framer Motion | UI animations and transitions |
| GSAP | Advanced animation sequences |
| Lenis | Smooth scrolling |
| Lucide React | Interface icons |
| ESLint | Code quality and linting |

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Install the following:

- **Node.js** — Node.js 20 or later is recommended.
- **npm** — included with Node.js.
- **Git** — to clone the repository.

Check your installed versions:

```bash
node --version
npm --version
git --version
```

### 1. Clone the repository

```bash
git clone https://github.com/Onkar-010/Khakiee.in.git
```

### 2. Open the project directory

```bash
cd Khakiee.in
```

### 3. Install dependencies

```bash
npm install
```

This installs the dependencies listed in `package.json`.

### 4. Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

The Next.js development server supports hot reloading, so changes to source files are reflected while you work.

To stop the server, press `Ctrl + C` in the terminal.

## Available Scripts

Run these commands from the project root:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Starts the production server after building |
| `npm run lint` | Runs ESLint across the project |

### Run the production build locally

```bash
npm run build
npm start
```

Then visit **http://localhost:3000**.

## Project Structure

The repository keeps application code under `src` and static assets under `public`.

```text
Khakie.in/
├── public/
│   └── images/                 # Static image assets
├── src/
│   ├── app/                    # Next.js app entry point, layout and global styles
│   ├── components/
│   │   ├── sections/           # Homepage content sections
│   │   ├── Navigation           # Site navigation
│   │   ├── SmoothScroll         # Smooth scrolling integration
│   │   ├── CustomCursor         # Custom cursor
│   │   ├── MusicPlayer          # Music playback interface
│   │   ├── TrackModal           # Track details modal
│   │   └── Footer               # Site footer
│   └── data/                    # Artist and website content data
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

> The structure above highlights the main areas of the application; individual component and asset files may change as the project evolves.

## Updating Website Content

- **Artist profile and details:** update the relevant data in `src/data/artist`.
- **Page sections and components:** edit the corresponding files in `src/components/sections/`.
- **Images and static assets:** add or replace files under `public/images/`, then update the relevant references in components or data files.
- **Music and track information:** update the relevant music data and player/track components. Ensure media URLs and asset paths remain valid.

For example, an image stored at `public/images/example.jpg` can be referenced from the application using `/images/example.jpg`.

## Environment Variables

The current project setup does not require environment variables for the standard local development commands described above.

If a future integration introduces API keys or other secrets:

1. Store local values in `.env.local`.
2. Document required variable names in an `.env.example` file.
3. Never commit real credentials or secret values.

## Code Quality

Run the linter before committing changes:

```bash
npm run lint
```

Create a production build to check for build-time issues:

```bash
npm run build
```

## Deployment

This Next.js application can be deployed to a platform that supports Next.js, such as [Vercel](https://vercel.com/).

For a typical Vercel deployment:

1. Import the GitHub repository into Vercel.
2. Select the **Next.js** framework preset.
3. Use `npm run build` as the build command.
4. Deploy the project.
5. Configure the production domain and verify the deployed website.

## Contributing

1. Create a branch for your change.
2. Make the required updates.
3. Run `npm run lint` and `npm run build`.
4. Commit your changes with a clear commit message.
5. Open a pull request for review.

## License

No license is currently specified in this repository. Unless a license is added, all rights remain with the respective project owner.
