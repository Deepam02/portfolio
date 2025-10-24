# Deepam Goyal - Portfolio

## Project info

A modern, interactive 3D portfolio website showcasing projects, skills, and open source contributions.

## How can I edit this code?

**Use your preferred IDE**

You can work locally using your own IDE. Clone this repo and push changes to deploy.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

This project is deployed to GitHub Pages. To deploy:

```sh
npm run deploy
```

This will build the project and push it to the `gh-pages` branch.

## Project Structure

```
src/
├── components/     # React components
├── data/          # Static data (projects, skills, etc.)
├── lib/           # Utility functions
└── pages/         # Page components
```

All content can be easily updated by editing the files in the `src/data/` folder.
