# Negozio Corso: deploy su S3 e CloudFront con GitHub Actions

Laboratorio del corso Udemy **AWS per Sviluppatori Web**, lezione *Cache CloudFront e invalidazione automatica
nella pipeline CI/CD*.

Una piccola SPA Vite pubblicata su un bucket S3 privato dietro Amazon CloudFront (OAC). Ogni push su `main` avvia
`.github/workflows/deploy.yml`:

1. `npm ci` e `npm run build` (Vite mette un hash nel nome di JS e CSS);
2. credenziali AWS temporanee con OIDC (`aws-actions/configure-aws-credentials`), senza chiavi nei segreti;
3. `aws s3 sync` degli asset con `Cache-Control: public, max-age=31536000, immutable`;
4. `aws s3 cp` di `index.html` con `Cache-Control: no-cache`;
5. `aws cloudfront create-invalidation --paths /index.html`.

## Cosa serve su AWS

- Identity provider OIDC `token.actions.githubusercontent.com`, audience `sts.amazonaws.com`.
- Un ruolo IAM con trust limitato a questo repository e al branch `main`, e la policy `iam/deploy-policy.json`
  (sostituite nome del bucket, account e ID della distribuzione con i vostri).

## Variabili del repository (Settings > Secrets and variables > Actions > Variables)

| Variabile | Esempio |
|---|---|
| `AWS_ROLE_ARN` | `arn:aws:iam::123456789012:role/github-deploy-corso-spa` |
| `S3_BUCKET` | `corso-spa-123456789012` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `E1234567890ABC` |

Con la GitHub CLI: `gh variable set S3_BUCKET --body corso-spa-123456789012`.

## Verifica

Aprite `requests.http` con l'estensione REST Client di VS Code: `index.html` risponde con `cache-control: no-cache`,
il bundle con hash con `public, max-age=31536000, immutable`, e alla seconda richiesta `x-cache: Hit from cloudfront`.

Dopo la lezione: eliminate il ruolo, l'identity provider (se non vi serve) e, se non vi servono più, distribuzione e
bucket. Le invalidazioni: i primi 1.000 percorsi al mese sono gratuiti.
