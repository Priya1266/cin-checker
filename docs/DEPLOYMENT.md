# Windows 11 setup and deployment

## 1. Install (once)
- Git: https://git-scm.com/download/win (default options)
- VS Code: https://code.visualstudio.com/
- Node.js LTS: https://nodejs.org/

Restart VS Code, open a terminal (Ctrl + `) and check:
```
git --version
node --version
```
Each prints a version number. Node must be 20 or newer.

## 2. Open and run
1. Right-click `cin-checker.zip` > Extract All, for example to `C:\Projects`.
2. VS Code > File > Open Folder > the folder that contains `package.json`.
3. In the terminal:
```
node --test
node scripts/serve.js
```
Expected: the tests end with `fail 0`; then `CIN Checker running at http://localhost:3000`. Open that address. Press Ctrl+C to stop.

(`npm test` and `npm start` do the same. If PowerShell says running scripts is disabled, use the `node` commands above.)

## 3. Put it on GitHub
1. Create an account at https://github.com, then **New repository**: name `cin-checker`, Public, and do **not** add a README.
2. In the VS Code terminal (use your own name, email and username):
```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git init
git add .
git commit -m "CIN and LLPIN checker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cin-checker.git
git push -u origin main
```
A browser window asks you to sign in on the first push.

## 4. Publish with GitHub Pages (free)
Repository > **Settings** > **Pages** > Source: **Deploy from a branch** > Branch `main`, folder `/ (root)` > **Save**.
After a few minutes the address appears: `https://YOUR-USERNAME.github.io/cin-checker/`

## 5. Verify the live site
Open it in a private/incognito window (no login), press **Load example**, download the CSV, and try it on your phone.
Then add the link to the "Live demo" line in `README.md`:
```
git add README.md
git commit -m "Add live link"
git push
```

## Common problems
| Problem | Fix |
| --- | --- |
| `remote origin already exists` | `git remote set-url origin <your repo URL>` |
| Page shows 404 | Wait a few minutes; check `index.html` is at the top level of the repository |
| Port 3000 in use | `$env:PORT=4000; node scripts/serve.js` |
