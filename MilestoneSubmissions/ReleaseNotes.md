# Release Notes

## Week of 11/30/2026
- keep updated with what you work on in the past week (idk if we will have a meeting this week)
- fixed my characters page not loading (extra comma in the sql)
- admin page: admins can make a template private (takes it off the library + kills the share link) or delete it, templates show their privacy, and removing someone's admin works right away
- added production session check to make website work publically on render for https
- created a character sheet page
- added delete template and delete character buttons
- got website added to render with main as rpgtemplates.onrender.com
- Tutorial Page done


## Week of 11/16/2026
- added list module
- updated group module to be less cluttered
- page module
- new character page
- sheet settings panel to change colours and grid size
- settings page
- forgot password, reset password
- added art cards for dashboard and edited formatting
- fixed template library formatting
- copy paste added
- search + sort (part 1): search box and sort dropdown on the template library, my templates, and my characters (newest, oldest, name A-Z / Z-A)
- search + sort (part 2): "most saved" sort + save counts on the library, "show" filter on my templates (all / made by me / saved from others)
- search + sort (part 3): live search, the list updates as you type or change a dropdown without reloading the page (still works without js)

## Week of 11/9/2026
- added visibility toggle to module setting
- general housekeeping + code readabilty
- there was a lot of temporary js in template-builder.hbs, so it was moved to 5 new .js files and overall slimmed everything down. this was a lot of work
- uploading a template now works with template studio
- created good looking error page instead of blank html
- Changed styling and fixed style.css bugs
- Made first version of color scheme, cleaning up nav bar and broken links, did first half of lab 10, fixed errors when trying to run localhost
- Set up skeletons and querys for charcters, library pages
- lab 10 tests: mocha/chai setup with its own test db in docker, tests for register and the welcome route
- npm test always runs in test mode so it cant touch the dev db
- removed the Zone.Identifier file that broke git pull on windows
- admin page (/manage) is admin only now
- admin can search users and templates from the nav search bars
- admin can delete and recover accounts (deleted accounts cant log in)
- admin can make/remove other admins and unshare templates, admin link added to nav
- admin can send an alert bar from /manage that shows at the top of every page
- lab 10 touchups: register rules moved to src/validateRegistration.js with a unit test, login tests for extra credit

## Week of 11/2/2026
- set up register and sign in pages
- set up dashboard
- db
- connection to db
- created empty admin page for placeholder
- started work on modular sheet design

## Week of 10/26/2026
- Set up the repo structure (MilestoneSubmissions, ProjectSourceCode, SourceCode)
- Added docker-compose.yaml (Postgres 14 + Node) to SourceCode
- Added README with project description, team, and meeting info
- Added .gitignore
- Added a placeholder index.html page
- Added the Lab 8 deliverable to MilestoneSubmissions
