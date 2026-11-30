# zaproszenia-pl

Repozytorium szkoleniowe do lekcji 1.3 modułu 1 kursu Claude Code dla programistów. W tej lekcji agent realizuje zgłoszenie o walidacji formularza zaproszenia, a Ty obserwujesz tryby pracy, zatwierdzanie planu i uprawnienia.

## Co jest w środku

Mały projekt w TypeScript. Właściciel przestrzeni roboczej zaprasza nowe osoby przez adres e-mail. Zgłoszenie do realizacji znajdziesz w pliku `docs/tickets/INV-142.md`.

## Jak uruchomić

Potrzebujesz Node.js w wersji 20 lub nowszej.

1. Sklonuj repozytorium i przejdź do jego katalogu.
2. Zainstaluj zależności: `npm install`.
3. Uruchom testy: `npm test`.
4. Sprawdź typy: `npx tsc --noEmit`.

Na gałęzi `main` testy przechodzą, a plik `src/workspace/validation.test.ts` zawiera tylko zaślepkę `it.todo`.

## Gałęzie

- `main` to stan początkowy. Od tej gałęzi zaczyna się nagranie. Pliku `src/workspace/validation.ts` jeszcze nie ma, bo agent tworzy go w trakcie lekcji.
- `final` to jedno z możliwych rozwiązań. Możesz porównać z nim swój wynik.

## Uprawnienia

Repozytorium nie zawiera pliku `.claude/settings.json`. Claude Code zapisuje tam reguły uprawnień, które zatwierdzisz w trakcie sesji. Plik `.claude/settings.local.json` jest w `.gitignore`.
