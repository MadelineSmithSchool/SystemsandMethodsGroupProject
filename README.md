# Rocket Powered Goblins (RPG Templates)

**Team 013-2 | DND4ALL**

A modular system to design, share, and use character sheets for any TTRPG you can dream of.

Users build their own templates with drag-and-drop fields like stats, skills, inventories, spell lists, and notes, with calculated values that update automatically. Sheets save to a personal account, and any template can be published to a public library for others to copy and tweak.

> "To provide a community with a Usable, Sharable, Modular system to reduce the complexity of tabletop roleplaying games and make them accessible to consumers."

## Team

| Name | GitHub | 
| ---- | ------- |
| Aidan Jiang | [aidantjiang](https://github.com/aidantjiang) | 
| Sawyer Rockey | [SawyerRockey](https://github.com/SawyerRockey) | 
| Kristin Kim | [skriblee-ksk](https://github.com/skriblee-ksk) | 
| Madeline Smith | [MadelineSmithSchool](https://github.com/MadelineSmithSchool) | 
| Lucas Moraca | [LuMo6282](https://github.com/LuMo6282) | 

## Project Info

- **Repository:** https://github.com/MadelineSmithSchool/SystemsandMethodsGroupProject
- **Methodology:** Waterfall
- **Communication:** Discord

## Meetings

- Team meeting: Tuesdays, 1:00 PM (Zoom)
- Meeting with TA: Mondays, 1:45 PM (Zoom)

## Render deployment

Set `NODE_ENV=production` and a long, random `SESSION_SECRET` in the Render service environment.
The app trusts one reverse proxy in production so HTTPS session cookies work behind Render.
Sessions use the default in-memory store, so they are lost when the service restarts and are not shared across instances.

Public templates owned by the active `RPGTemplates` account are added to each new account's saved templates and synchronized to existing active accounts whenever the server starts or one of those templates is published or updated. Uploads start private and are distributed when published. Private and unlisted templates are not added automatically.
In My Templates, owners can delete their templates for everyone; other users can remove saved templates from their own accounts without deleting characters. A removed default template can be added again by the automatic sync.

## Template builder inputs

Use an input's source menu to browse canvases, modules, and list rows and columns. Select the first menu option to return to a fixed or player-entered value. Each list checkbox row can set the numeric values returned when checked and unchecked; existing rows default to 1 and 0.
New Math modules are shown in Playtest by default; their visibility can be changed in Module settings.

## Admin page

Go to http://localhost:3001/manage. Only admins can see it.

To make yourself an admin:
1. Register an account
2. In `ProjectSourceCode/`, run `docker compose exec db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'`
3. Run `UPDATE users SET is_admin = TRUE WHERE username = 'yourname';` then `\q`
4. Log out and back in

After that you can make other people admins from the admin page.

## What the Project Does

Rocket Powered Goblins (RPG Templates) is a web application for creating and using customizable character sheets for tabletop role-playing games (TTRPGs). Instead of requiring every game to use the same fixed sheet, players can build templates that fit their game, save them to their account, and publish templates for other users to discover and reuse.

The template builder supports modular sheet content such as stats, skills, inventories, spell lists, and notes. Templates can include calculated values, and users can create characters from templates and maintain their own character sheets. The public library lets users search, sort, and browse shared templates, then save templates to their personal collection. Users can also upload and download template data as JSON. Accounts include profile settings and password-reset functionality; administrators can manage users, moderate templates, and publish a site-wide alert.

The project is intended to make tabletop character sheets more adaptable and easier to share across different games and communities.

## Main Features

- Register, sign in, and manage an account.
- Create reusable templates using modular fields and calculated values.
- Create and manage character sheets based on templates.
- Publish templates to the public library or share them with privacy settings.
- Search and sort templates and personal lists.
- Upload and download template data in JSON format.
- Reset a forgotten password.
- Use administrator tools to manage accounts, templates, and site alerts.

## Technology and Architecture

- **Application server:** Node.js and Express
- **User interface:** Handlebars templates, HTML, CSS, and JavaScript
- **Database:** PostgreSQL
- **Database access:** `pg-promise`
- **Authentication:** Express sessions and `bcryptjs` password hashing
- **Containers:** Docker Compose with Node.js and PostgreSQL services
- **Testing:** Mocha, Chai, and Chai HTTP

At a high level, a user's browser requests pages from the Express application. Express renders the Handlebars views, serves the page assets, and handles form submissions and application routes. The server reads and writes application data in PostgreSQL. Login state is maintained with sessions, while account passwords are stored as bcrypt hashes.

## Project Organization

```text
SystemsandMethodsGroupProject/
├── README.md
├── ReleaseNotes.md
├── TeamMeetingLogs.txt
├── MilestoneSubmissions/
│   └── course milestone deliverables
├── milestones/
│   └── uat-plan.md
└── ProjectSourceCode/
    ├── app.js
    ├── create.sql
    ├── docker-compose.yaml
    ├── docker-compose.test.yaml
    ├── package.json
    ├── init_data/
    │   └── insert.sql
    ├── layouts/
    │   └── main.hbs
    ├── pages/
    │   ├── *.hbs
    │   ├── css/
    │   └── images/
    ├── partials/
    │   └── shared Handlebars components
    ├── routes/
    │   └── route and client-side JavaScript modules
    ├── src/
    │   ├── db.js
    │   ├── listQuery.js
    │   ├── mailer.js
    │   └── validateRegistration.js
    ├── migrations/
    └── test/
```

- `app.js` configures Express, sessions, middleware, and application routes.
- `create.sql` defines the PostgreSQL schema. `init_data/insert.sql` contains initial data.
- `pages/` contains the Handlebars pages and static stylesheets and images.
- `layouts/` and `partials/` hold the shared page layout and reusable view components.
- `routes/` contains route modules and JavaScript modules used by the template and list interfaces.
- `src/` contains shared database and helper code, including registration validation and password-reset email support.
- `migrations/` contains incremental database changes.
- `test/` contains automated tests. `milestones/uat-plan.md` contains the manual user-acceptance test plan.

## Run Locally

### Prerequisites

- Docker with the Docker Compose plugin
- Node.js 22.x and npm
- Git, to clone the repository

### Start the application

1. Clone the repository and change into `ProjectSourceCode/`.
2. Create a local `.env` file in `ProjectSourceCode/`. Do not commit this file. Set database and session values for your environment:

   ```dotenv
   POSTGRES_HOST=db
   POSTGRES_PORT=5432
   POSTGRES_USER=your_local_db_user
   POSTGRES_PASSWORD=your_local_db_password
   POSTGRES_DB=your_local_db_name
   SESSION_SECRET=replace_with_a_long_random_secret
   BASE_URL=http://localhost:3001
   ```

   Replace the example database credentials and session secret with your own local values. To send password-reset emails instead of displaying a development reset link in the server logs, also configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`.

3. Install the Node.js dependencies from `ProjectSourceCode/`:

   ```sh
   npm install
   ```

4. Start the application and database:

   ```sh
   docker compose up -d
   ```

5. Open [http://localhost:3001](http://localhost:3001).

To stop the services, run `docker compose down` from `ProjectSourceCode/`. The database uses a Docker volume so its data persists when the services are stopped.

## Run the Automated Tests

The tests use a separate PostgreSQL test database. From `ProjectSourceCode/`, create the test environment file and run the test Compose project:

```sh
cp .env.test.example .env.test
docker compose -p lab10-tests -f docker-compose.test.yaml up --abort-on-container-exit --exit-code-from tests
docker compose -p lab10-tests -f docker-compose.test.yaml down
```

`.env.test.example` contains local test-only values. The test setup guards against running the test suite against a database whose name does not end in `_test`. For additional testing details and the test list, see [`ProjectSourceCode/test/README.md`](ProjectSourceCode/test/README.md).

## Deployed Application

[Rocket Powered Goblins Placeholder Title](https://rpgtemplates.onrender.com/)

## Future Scope

Possible enhancements for future versions include:

- **User messaging:** Let users discuss campaigns, share templates, and coordinate sheet changes.
- **Campaign groups:** Allow a group to share campaign-specific character sheets and templates.
- **Template feedback:** Add ratings, comments, and suggestions to help users discover and improve templates.
- **More customization:** Expand the available field types and calculations to support more TTRPG systems.
- **Import and export options:** Support additional file formats and make character sheets easier to use offline.
