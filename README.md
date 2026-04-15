# HireSight

Local job scam detection app with:

- Express backend on port `5000`
- Static frontend served from `/`
- API routes for analysis, company lookup, and scam reports

## Run

In PowerShell from the project root:

```powershell
node server.js
```

If you prefer npm in PowerShell, use:

```powershell
npm.cmd start
```

Then open:

```text
http://localhost:5000
```

## Common Startup Issues

If you see this message:

```text
Port 5000 is already in use. Stop the existing server or run with a different PORT.
```

it means the app is already running in another terminal. Stop the old one with `Ctrl+C`, then start it once.

If `npm start` fails in PowerShell because of execution policy, use `npm.cmd start` or `node server.js`.

## Health Check

To verify the backend from the terminal:

```powershell
npm run health
```

or:

```powershell
Invoke-WebRequest -UseBasicParsing http://localhost:5000/api/health
```
