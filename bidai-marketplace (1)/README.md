# Bid.ai Marketplace

Requirements: Node.js >= 18

1. Install

```bash
npm install
```

2. Run json-server (optional):

```bash
npm run start:json-server
```

This starts a fake REST API at http://localhost:4000

3. Run dev server

```bash
npm run dev
```

4. Open http://localhost:5173

### To use Firebase instead of json-server
- Create a Firebase project, enable Firestore.
- Add credentials to `.env.local` (see `.env.local.sample`)
- Set USE_FIREBASE = true in `src/lib/api.js` and make sure `src/firebaseConfig.js` exists.
