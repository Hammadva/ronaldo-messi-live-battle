RONALDO vs MESSI — KUBO AUDIENCE INTEGRATION

AUDIENCE RULES
- Comment exactly A: join Team Ronaldo and add 10 points.
- Comment exactly B: join Team Messi and add 10 points.
- Once a viewer chooses A or B, their like events add 1 point to that team (max 5 like-points per viewer per second).
- Usernames and available profile images appear in the chosen team's fan panel.
- Gifts are ignored for scoring and do not affect the winner.
- Existing host +50 buttons, 1,000-point target, animations and sounds remain.

SECURITY
- Never paste the Kubo API key into HTML, this ZIP, a public chat, or the browser.
- Netlify Function reads KUBO_API_KEY server-side.
- Browser receives only a short-lived WebSocket URL.
- Kubo API key requires the live:read scope.

SETUP
1. In Kubo Developer Console, create a new API key with live:read scope. Copy it once and keep it private.
2. Deploy this whole folder as a Netlify project with build processing enabled.
   The root contains netlify.toml and netlify/functions/kubo-token.mjs.
   The public/ folder is the publish directory.
3. In Netlify Project configuration > Environment variables, add:
   Name: KUBO_API_KEY
   Value: your Kubo API key
   Scope: Functions (or All scopes if Functions-only is unavailable)
   Mark as secret if offered.
4. Redeploy the site after setting the variable.
5. Open the updated HTTPS app, start TikTok LIVE only when appropriate, then tap LIVE CONNECT.
6. Viewers comment exactly A or B. A selects Ronaldo, B selects Messi.
7. Likes from viewers who selected a team add points to that team.
8. Gift events never score.

IMPORTANT
- This package has not been tested with your actual Kubo API key/account.
- Kubo frames contain a messages array; the browser parser handles this documented format.
- User/avatar fields vary by event payload; the integration uses common field variants and should be verified against a real event.
- Kubo's docs say token lifetime defaults to 60 seconds; the returned WebSocket URL is used immediately.
- Your TikTok account has recent LIVE authenticity restrictions. Viewer prompts that exchange engagement for points may be interpreted as artificial engagement. Do not go LIVE again until you have reviewed TikTok's rules and account status. This integration cannot guarantee TikTok approval.
- Do not use gift-based scoring, gift targets, or promises.
