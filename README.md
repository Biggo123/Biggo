# step1

A tiny app for the first step: **a person who owns no bitcoin can receive money
and pass it on without ever learning what bitcoin is.**

Inspired by <https://cashu.space/> — *"Send money like a message."*

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # -> dist/
```

## Try the loop

1. Open <http://localhost:5173>.
2. **Get started** → **Add money** (test sats).
3. **Send €10** → copy the link.
4. Open the link in a private window → **Claim it** → **Send some on**.

No account is needed to claim. That is the point.

## What it is

- A link is the money: the recipient opens it and the money is theirs.
- Fiat on screen; the rails are invisible.
- Cashu ecash on a test mint (`testnut.cashu.space`).
- Test money only — no real value, no cash-out yet.

## What it is not

Not a wallet for bitcoiners. Not a savings product. Not a business yet.

## Read next

- [CONTEXT.md](CONTEXT.md) — inspiration, principles, current state, open questions.
- [AGENTS.md](AGENTS.md) — working rules for contributors and agents.
