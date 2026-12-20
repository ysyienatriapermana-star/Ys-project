# Ys-project

## Firebase login and game data

The site uses Firebase Authentication (Email/Password) and Realtime Database.
Usernames are mapped to internal sign-in addresses; players still log in with
their username and PIN. PINs must contain 6–12 digits.

Before publishing:

1. In Firebase Console, enable **Authentication → Sign-in method → Email/Password**
   and **Google**. Add the deployed site domain under **Authentication → Settings → Authorized domains**.
2. In **Realtime Database → Rules**, publish the rules from `database.rules.json`.
   They restrict each account to its own `/users/{uid}` data.
3. Keep the Firebase web configuration in `firebase-config.js`. Web API keys are
   public identifiers; database access must be protected by the published rules.
4. Enable HTTPS for the GitHub Pages custom domain. The login and game are
   intentionally blocked on non-secure HTTP pages.

Existing browser-only accounts can migrate by logging in with the old username
and PIN. PINs shorter than six digits require entering a new 6–12 digit PIN
when prompted. Game slots are loaded from and saved to Realtime Database.
Because sign-in uses an internal email alias, users cannot reset a forgotten PIN
by email; keep the PIN and a JSON backup safe.