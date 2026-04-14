## Oahu Surf Talk

A community web app where surfers can log in and post daily condition reports for surf breaks around Oahu.

### Features

- Email/password signup and login
- Surf spot pages for Oahu breaks
- Daily report posts with a 1-5 rating
- Recent reports feed on the home page

### Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env vars and set your auth secret:

   ```bash
   cp .env.example .env
   ```

3. Create/update the SQLite schema:

   ```bash
   npm run db:push
   ```

4. Run the app:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).
