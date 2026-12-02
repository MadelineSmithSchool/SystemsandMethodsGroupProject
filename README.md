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
