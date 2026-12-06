# Security policy

## Supported versions

This is pre-alpha software. Only the `main` branch is supported. There are no
maintained release branches yet.

## Reporting a vulnerability

Please use GitHub's private security advisory flow:

<https://github.com/Biggo123/Biggo/security/advisories/new>

Do not open a public issue, and do not include seed phrases, tokens, private
keys or personal data in a report. If the advisory flow is unavailable, contact
the maintainers through the repository profile.

## Scope and threat model

- **Test network only.** The app points at `testnut.cashu.space` and uses fake
  sats. It is not safe for real money.
- **The mint custodies the backing bitcoin.** A balance is a claim on the mint,
  not a deposit. A malicious, insolvent or offline mint can cause loss.
- **The demo seed is in `localStorage`.** That is acceptable for test money and
  not acceptable for real funds. Passkeys and a recoverable seed are planned;
  see [docs/security-model.md](docs/security-model.md).
- **Bearer links are cash.** Anyone with a send link can claim it. Do not share
  one with anyone you would not hand cash to.
- **No backend.** There is no server to compromise, but there is also no
  server-side recovery or fraud protection.

## What we will do

- Acknowledge a report and ask for a private reproduction.
- Fix the issue and credit the reporter if they want.
- Publish an advisory once a fix is available.

## What we will not do

- Recover lost seeds, claimed links or funds sent to a test mint.
- Treat test-money loss as a production incident.
