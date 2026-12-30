# Splitty

Aplikacja webowa dla grup znajomych organizujących wspólne wyjazdy: wydatki, podział kosztów, rozliczenia „kto komu ile” oraz bezpieczne przechowywanie kodów dostępu (PIN-y do skrytek, bram, numery rezerwacji).

**Autorzy:** Sebastian Markowicz (179559) – frontend, Paweł Matejak (179560) – backend

## Stack

| Warstwa        | Technologie                                      |
| -------------- | ------------------------------------------------ |
| Frontend       | Next.js, React, TypeScript, React-Bootstrap      |
| Backend        | Node.js, NestJS, TypeScript, TypeORM             |
| Baza danych    | PostgreSQL 16                                    |
| Infrastruktura | Docker, Docker Compose, pnpm workspaces          |
| Jakość kodu    | ESLint, Prettier, husky, lint-staged, commitlint |

## Struktura repozytorium

```
Splitty/
├─ apps/
│  ├─ backend/          NestJS + TypeORM (migracje w src/database/migrations)
│  └─ frontend/         Next.js + React-Bootstrap
├─ packages/
│  └─ shared/           wspólne schematy i typy (używane przez BE i FE)
├─ docker-compose.yml
├─ .env.example
└─ README.md
```

## Uruchomienie (Docker)

Wymagany jest Docker z Docker Compose.

```bash
git clone https://github.com/Pawel332/Splitty.git
cd Splitty
cp .env.example .env
docker compose up --build
```

### Adresy usług

| Usługa                 | Adres                        |
| ---------------------- | ---------------------------- |
| Frontend               | http://localhost:3001        |
| Backend (API)          | http://localhost:3000        |
| Health check           | http://localhost:3000/health |
| Adminer (podgląd bazy) | http://localhost:8080        |

**Logowanie do Adminera:** system `PostgreSQL`, serwer `db`, użytkownik / hasło / baza zgodnie z `.env`

### Przydatne komendy

```bash
docker compose up --build -d   # uruchomienie w tle
docker compose ps              # stan kontenerów (powinno być "healthy")
docker compose logs -f backend # logi wybranej usługi
docker compose down            # zatrzymanie
docker compose down -v         # zatrzymanie + usunięcie danych bazy
```

## Konfiguracja (.env)

Wszystkie zmienne są opisane w [`.env.example`](.env.example). Plik `.env` nie jest commitowany.

| Zmienna                               | Domyślnie   | Opis                                                                           |
| ------------------------------------- | ----------- | ------------------------------------------------------------------------------ |
| `DB_HOST`                             | `localhost` | host bazy przy uruchamianiu backendu lokalnie (w Dockerze nadpisywany na `db`) |
| `DB_PORT`                             | `5432`      | port bazy wystawiony na hoście                                                 |
| `DB_USER` / `DB_PASSWORD` / `DB_NAME` | `splitty`   | dane dostępowe do PostgreSQL                                                   |
| `BACKEND_PORT`                        | `3000`      | port backendu na hoście                                                        |
| `FRONTEND_PORT`                       | `3001`      | port frontendu na hoście                                                       |
| `ADMINER_PORT`                        | `8080`      | port Adminera na hoście                                                        |

## Praca lokalna (bez Dockera dla aplikacji)

Wymagany Node.js 24 (`.nvmrc`) i pnpm (`corepack enable`).

```bash
pnpm install
cp .env.example .env
docker compose up -d db        # sama baza w Dockerze

pnpm --filter @splitty/shared build
pnpm --filter @splitty/backend start:dev    # http://localhost:3000
pnpm --filter @splitty/frontend dev -p 3001 # http://localhost:3001
```

### Skrypty w katalogu głównym

| Komenda          | Opis                         |
| ---------------- | ---------------------------- |
| `pnpm build`     | build wszystkich pakietów    |
| `pnpm lint`      | lint wszystkich pakietów     |
| `pnpm typecheck` | sprawdzenie typów TypeScript |
| `pnpm test`      | testy                        |
| `pnpm format`    | formatowanie Prettierem      |

### Migracje (backend)

Uruchamiane z katalogu `apps/backend`:

```bash
pnpm migration:show                                        # lista migracji i ich stan
pnpm migration:generate src/database/migrations/NazwaZmiany # migracja z różnic w encjach
pnpm migration:create src/database/migrations/NazwaZmiany   # pusta migracja
pnpm migration:run                                         # wykonanie
pnpm migration:revert                                      # cofnięcie ostatniej
```

## Konta testowe

_Zostaną dodane razem z seedem danych testowych._

## Rotacja klucza szyfrowania (AES-256-GCM)

_Procedura zostanie opisana po implementacji szyfrowania sekretów._

## Praca z repozytorium

- Każde zadanie to issue na GitHubie i osobny branch `feature/<nr-issue>-opis` / `fix/...`.
- Commity w formacie [Conventional Commits](https://www.conventionalcommits.org/), np. `feat(expenses): add split calculation` – sprawdzane przez commitlint (dozwolone scope'y w `commitlint.config.cjs`).
- Przed commitem husky uruchamia lint-staged (Prettier/ESLint na zmienionych plikach).
