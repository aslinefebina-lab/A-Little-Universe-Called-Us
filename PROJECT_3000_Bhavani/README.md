# PROJECT 3000 — For Bhavani Shankar

A responsive, single-page, Iron Man-inspired (original, non-Marvel artwork) appreciation website. Built with plain HTML, CSS and JavaScript so it is simple to run, push to GitHub and deploy on Vercel.

## Run locally
No installation is required.
- Open this folder in VS Code.
- Use the Live Server extension and open `index.html`, or run a local static server.
- You can also deploy the folder directly to Vercel.

## Add the Woh Din background song
The song is not included because it is copyrighted audio.
1. Obtain an audio file you are legally allowed to use.
2. Rename it exactly to `woh-din.mp3`.
3. Place it inside `public/audio/`.
4. The website already points to `/audio/woh-din.mp3`.
5. Test the sound button. Browsers require a user click before audio can play.

## GitHub
From this folder in PowerShell:
```powershell
git init
git add .
git commit -m "Create Project 3000 tribute website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
If the remote already exists, use `git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git`.

## Vercel
Import the GitHub repository in Vercel. Framework preset: Other. Build command: leave empty. Output directory: `.`. Deploy.

## Personalisation
The letter is in `index.html` inside `<article class="letter-content">`. Edit the text there if you want to add a private memory or inside joke.
