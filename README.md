# CampusPulse

A college complaint web app. Students report facility problems, staff fix them, and only the student who reported a problem can confirm the fix. An admin decides only if the student does not reply for 7 days.

## Run it on Windows

You need these once:

1. [Node.js](https://nodejs.org) 24 LTS (22.12 or newer also works)
2. [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) 8. Remember the root password you choose.
3. [Git](https://git-scm.com/download/win)

### The quick way

Double-click `start-campuspulse.cmd`. The first time, it installs the libraries, asks for your MySQL root password, creates the database, adds sample data and opens the app. After that, it only starts the app.

### Step by step

If this folder is inside OneDrive, copy it out first, for example to `C:\Users\<you>\CampusPulse`. OneDrive can lock project files, and it uploads your `.env` passwords to your OneDrive account.

Open the folder in VS Code, open a terminal (Ctrl + `), and run these one at a time:

```
npm install
copy .env.example .env
```

Open `.env` and fill in two lines, then save:

- `DB_ADMIN_PASSWORD` is your MySQL root password. Put it in quotes if it contains `#`.
- `DB_PASSWORD` is any new password. The next command creates the account that uses it.

```
npm run db:setup
npm run db:sample
npm run dev
```

Open http://localhost:5173. Press Ctrl + C in the terminal to stop.

## Sample accounts

Every sample account uses the password `sample-password`.

| Role | Email |
|---|---|
| Student | sample.student@college.test |
| Staff (Electrical, Network) | sample.staff@college.test |
| Staff (Plumbing, Furniture, Cleaning) | sample.staff2@college.test |
| Admin | sample.admin@college.test |

To start with an empty app instead, skip `db:sample` and run `npm run admin:create`.

New students sign up with an email ending in `@college.test`. No email is sent on your computer: the 6-digit code is printed in the terminal.

## If something goes wrong

| Message | What to do |
|---|---|
| `running scripts is disabled on this system` | Type `npm.cmd` instead of `npm`, or use a Command Prompt terminal |
| `Could not set up the database` | Check that the MySQL service is running and that `DB_ADMIN_PASSWORD` is right |
| `Port 5173 is already in use` | Another copy is running. Close its terminal. |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Runs the app and reloads it when you change code |
| `npm run lint`, `npm run typecheck` | Checks the code without running it |
| `npm test` | Rule and API tests, on a separate test database |
| `npm run test:e2e` | Browser tests. The first time, run `npx playwright install chromium`. |
| `npm run build`, `npm start` | Builds and runs the finished app |
| `npm run db:load -w server` | Measures speed with 5,000 complaints |
| `npm run backup`, `npm run restore` | See [deploy and backup](docs/06-deploy-and-backup.md) |

## How the code is organised

| Folder | What it contains |
|---|---|
| `server/src/rules` | Status, points and deadline rules. No database code, so they are easy to read and test. **Start here.** |
| `server/src/services` | The work: accounts, complaints, photos, notifications and the 5-minute job |
| `server/src/routes` | The API addresses. Each one checks the login, role and input, then calls a service. |
| `server/migrations` | The database tables |
| `web/src` | The website. `pages` has the screens and `ui.tsx` the shared parts. |
| `server/test`, `e2e` | Tests |

## Documents

[Requirements](docs/01-requirements.md) | [Database](docs/02-database.md) | [Screens](docs/03-screens.md) | [Design](docs/04-design.md) | [API](docs/05-api.md) | [Deploy and backup](docs/06-deploy-and-backup.md) | [Security review](docs/07-security.md) | [Demo and interview](docs/08-demo-and-interview.md) | [Testing](TESTING.md) | Guides for [students](docs/guide-student.md), [staff](docs/guide-staff.md) and [admins](docs/guide-admin.md)

## Libraries added to the ones in the brief

| Library | Why |
|---|---|
| mysql2 | Connects to MySQL with parameterised queries |
| @node-rs/argon2 | Argon2id password hashing |
| sharp, multer | Reads uploads, checks the real image content and re-encodes it |
| helmet, express-rate-limit | Security headers, and limits on repeated attempts |
| nodemailer | Sends the sign-up and password codes |
| dotenv, cookie, tsx, concurrently | Read `.env`, read cookies, run TypeScript, run two programs together |
| three | Draws the 3D campus. It loads only on screens that show it. |
| lucide-react, @fontsource-variable/unbounded and /manrope | Icons and the two fonts |
| @axe-core/playwright | Finds accessibility problems in the browser tests |
