# CLAUDE.md

Projekt to mały moduł SaaS. Właściciel przestrzeni roboczej zaprasza nowe osoby przez adres e-mail.

## Struktura

- `src/workspace/invite.ts` tworzy zaproszenie i sprawdza, czy osoba już jest członkiem.
- `src/workspace/types.ts` zawiera typy przestrzeni, członka i zaproszenia.
- `src/shared/email.ts` zawiera wspólny wzorzec adresu e-mail, z którego korzysta też rejestracja.
- `src/config/disposableDomains.ts` zawiera listę domen tymczasowych skrzynek.
- `docs/tickets/` zawiera zgłoszenia do realizacji.

## Polecenia

- `npm test` uruchamia testy (Vitest).
- `npx tsc --noEmit` sprawdza typy.

## Zasady

- Testy leżą obok kodu, w plikach `*.test.ts`.
- Komunikaty dla osób korzystających z produktu piszemy po polsku. Kod, nazwy plików i commity piszemy po angielsku.
