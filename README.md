# szolaneoptika

A Szolane Optika (Tápiószele) weboldala. Next.js 16 (App Router), Tailwind 4, Motion, Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

- A tartalom a `lib/content.ts` és `lib/site.ts` fájlokban van (szövegek, nyitvatartás, elérhetőségek, akciók).
- A kapcsolati űrlap SMTP-n küld; a szükséges változók a `.env.example` fájlban.
- Docker: `docker build -t szolaneoptika .` (standalone kimenet, 3000-es port).
- A régi Webnode-os, perjellel végződő címek (`/rolunk/`) a `proxy.ts`-ben irányítódnak át.
