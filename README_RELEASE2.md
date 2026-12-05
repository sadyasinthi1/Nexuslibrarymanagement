# Team Nexus — Release 2 upgrade
This is a source-code upgrade, not verified deployment or test evidence. Copy the files into your existing Git repository (preserve its .git folder and your local .env). Do not copy the original .env into a submission or repository. Use Node 22.12+.

## Local Windows PowerShell
1. `npm install`
2. `npm run build`
3. `npm start` (existing Atlas credentials in .env; or use Docker for local-only tests)
4. Open http://localhost:3000.
5. In a second terminal: `npm test`, then `npm run test:api`.
6. Optional install for browser tests: `npm install -D cypress@15` (requires supported Node version), then `npm run test:e2e`. Cypress is intentionally optional so its large binary does not block cloud deployment. Capture terminal results, generated screenshots and video. To use actual Studio AI follow current Cypress Cloud setup; the supplied spec is a normal E2E spec, not proof Studio AI was used.

## Render deployment
Connect the existing GitHub repo, branch main; build command `CYPRESS_INSTALL_BINARY=0 npm ci --include=dev && npm run build` (commit package-lock.json after npm install), start command `npm start`. Set MONGO_URI and JWT_SECRET securely in Render, not GitHub. Allow Render's outbound IP ranges in Atlas. Enable automatic deployments. Use a separate demo database where possible. Check /api/health and the UI. Commit and merge a branch changing the footer, then capture the deployed before/after and Render deploy history.

## Changes
React frontend, protected navigation, account creation/login/profile update/delete, personal book CRUD, admin-only user directory, explicitly opt-in shared catalogue (public fields only), statistics component, book search, MongoDB indexes, unit tests and browser E2E test. Existing API smoke test retained. No credentials, node_modules or fabricated test artifacts included. The original first-release public HTML/JS are no longer served; this build serves dist. Keep any existing assignment documents in your repo after removing secrets. Actual test/deployment evidence must be produced by you.
