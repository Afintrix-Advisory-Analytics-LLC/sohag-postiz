# Afintrix Social Media Management and Publishing

Plan, schedule and publish posts to social media channels: calendar, media library, teams, webhooks, automatic
posts, analytics and a public API.

This is the Afintrix version of the open source project [Postiz](https://github.com/gitroomhq/postiz-app).
It is a fork, so updates of the original can be merged into it. The original is under the GNU Affero
General Public License v3.0. This version is under the same license, see [LICENSE](./LICENSE).

## Branches

- `master` is the Afintrix version. It is built on release v2.30.0 of the original.
- `main` is an untouched copy of the original. Do not deploy it: it has no Afintrix design.

## Start

```bash
cp .env.compose.example .env          # then fill in the values
docker compose -f docker-compose.yml up -d --build
```

- `Dockerfile` builds the pages, the server and the scheduler from this folder. The build needs about 5 GB of
  memory and 20 GB of disk. `docker-compose.yaml` and `Dockerfile.dev` belong to the original and are not used.
- `docker-compose.yml` expects the external Docker network `afintrix-postiz-z02ft7`.
- `.env` holds passwords. Git ignores it, and it must never be committed.
- `.env.example` lists every setting the original knows. Add the ones you need to `docker-compose.yml`.
- The app needs internet access at every start.

On an empty database the first visitor can create the first account, which becomes the administrator. Create it
right after the first start. After that registration is closed (`DISABLE_REGISTRATION`).
With the email settings filled in, the account must be confirmed from an email first, so check that they work.

## Moving an existing installation to this repository

1. Back up the volumes first: the database (`postgres-volume`), the uploads (`postiz-uploads`) and the scheduler
   database (`temporal-pg-data`).
2. Keep every value in `.env` as it is, above all `DB_PASSWORD`, `JWT_SECRET` and `TEMPORAL_PASSWORD`.
3. Keep the Compose project name. The volumes carry that name, so another one starts an empty installation.
   `docker volume ls` shows it.
4. Build and start as above. The database is updated at every start.

An installation that ran a newer release than v2.30.0 must not be moved here: its database would be taken back.

## Dates

Dates read MM/DD/YY and times 6:30pm, in Eastern time.

## Merging updates of the original

```bash
git remote add upstream https://github.com/gitroomhq/postiz-app.git
git fetch upstream main
git merge upstream/main
```

Look for the original name after a merge, test the build before it goes live, and set the new release number in
`Dockerfile` (`NEXT_PUBLIC_VERSION`) and `docker-compose.yml` (`image`).
The places that carry most of the Afintrix design:

| What | Where |
| --- | --- |
| Colors, fonts, sign-in pages | `apps/frontend/src/app/afintrix/`, `apps/frontend/src/components/auth/` |
| Frame of the public pages | `apps/frontend/src/components/afintrix/` |
| Logos | `apps/frontend/public/afintrix/` |
| Emails | `libraries/nestjs-libraries/src/emails/afintrix.email.ts` |
| Wording and translations | `libraries/react-shared-libraries/src/translation/` |
