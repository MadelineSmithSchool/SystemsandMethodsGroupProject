// admin page (/manage)
const express = require('express');

module.exports = (db) => {
  const router = express.Router();

  // only admins get in, everyone else just sees a 404
  // checks the db every time, so taking away someone's admin (or deleting them) works right away
  router.use(async (req, res, next) => {
    if (!req.session.user) return res.status(404).send('Not found.');
    try {
      const me = await db.oneOrNone('SELECT is_admin FROM users WHERE user_id = $1 AND deleted_at IS NULL', [req.session.user.id]);
      req.session.user.admin = Boolean(me && me.is_admin); // keeps the nav link up to date too
      if (!req.session.user.admin) return res.status(404).send('Not found.');
      res.locals.admin = true; // for the nav
      next();
    } catch (err) {
      next(err);
    }
  });

  // ids in the url have to be numbers
  router.param('id', (req, res, next, id) => {
    if (!/^\d{1,9}$/.test(id)) return res.status(404).send('Not found.');
    next();
  });

  // search users and templates (?users=... and ?templates=... from the nav search boxes)
  router.get('/', async (req, res, next) => {
    const userSearch = typeof req.query.users === 'string' ? req.query.users.trim() : '';
    const templateSearch = typeof req.query.templates === 'string' ? req.query.templates.trim() : '';

    try {
      const users = await db.any(
        `SELECT u.user_id, u.username, u.email, u.is_admin, to_char(u.created_at, 'YYYY-MM-DD') AS joined,
           to_char(u.deleted_at, 'YYYY-MM-DD') AS deleted,
           COUNT(t.template_id) AS template_count
         FROM users u LEFT JOIN templates t ON t.user_id = u.user_id
         WHERE u.username ILIKE $1 OR u.email ILIKE $1
         GROUP BY u.user_id ORDER BY u.username LIMIT 50`,
        ['%' + userSearch + '%']
      );
      const templates = await db.any(
        `SELECT t.template_id, t.template_name, t.share_id, u.username, to_char(t.created_at, 'YYYY-MM-DD') AS created,
           CASE t.privacy_level WHEN 1 THEN 'Public' WHEN 2 THEN 'Unlisted' ELSE 'Private' END AS privacy,
           (t.privacy_level <> 0) AS visible
         FROM templates t LEFT JOIN users u ON u.user_id = t.user_id
         WHERE t.template_name ILIKE $1 OR t.template_desc ILIKE $1 OR u.username ILIKE $1
         ORDER BY t.created_at DESC LIMIT 50`,
        ['%' + templateSearch + '%']
      );
      const counts = await db.one(
        `SELECT (SELECT COUNT(*) FROM users) AS users,
           (SELECT COUNT(*) FROM users WHERE deleted_at IS NOT NULL) AS deleted,
           (SELECT COUNT(*) FROM templates) AS templates,
           (SELECT COUNT(*) FROM templates WHERE privacy_level = 1) AS public`
      );
      res.render('pages/admin', { title: 'Admin', users, templates, counts, userSearch, templateSearch });
    } catch (err) {
      next(err);
    }
  });

  // delete just marks the account, so it can be recovered later
  router.post('/users/:id/delete', async (req, res, next) => {
    if (Number(req.params.id) === req.session.user.id) return res.status(400).send('You can not delete your own account.');
    try {
      await db.none('UPDATE users SET deleted_at = NOW() WHERE user_id = $1', [req.params.id]);
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  router.post('/users/:id/recover', async (req, res, next) => {
    try {
      await db.none('UPDATE users SET deleted_at = NULL WHERE user_id = $1', [req.params.id]);
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  // make admin / remove admin (removing kicks in right away, a new admin gets the nav link next login)
  router.post('/users/:id/admin', async (req, res, next) => {
    if (Number(req.params.id) === req.session.user.id) return res.status(400).send('You can not change your own admin status.');
    try {
      await db.none('UPDATE users SET is_admin = NOT is_admin WHERE user_id = $1', [req.params.id]);
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  // alert bar on every page (newest one shows)
  router.post('/alert', async (req, res, next) => {
    const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';
    if (!message || message.length > 255) return res.status(400).send('Alert has to be 1-255 characters.');
    try {
      await db.none('INSERT INTO site_alerts (message) VALUES ($1)', [message]);
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  router.post('/alert/clear', async (req, res, next) => {
    try {
      await db.none('DELETE FROM site_alerts');
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  // makes a template private: takes it out of the library and kills its share link
  // (same thing that happens when the owner sets it to private)
  router.post('/templates/:id/hide', async (req, res, next) => {
    try {
      await db.none('UPDATE templates SET privacy_level = 0, share_id = NULL WHERE template_id = $1', [req.params.id]);
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  // deletes a template for good, same steps as the owner's delete in routes/templates.js
  router.post('/templates/:id/delete', async (req, res, next) => {
    try {
      await db.tx(async (t) => {
        await t.none('DELETE FROM player_library WHERE template_id = $1', [req.params.id]);
        await t.none('UPDATE characters SET template_id = NULL WHERE template_id = $1', [req.params.id]);
        await t.none('DELETE FROM templates WHERE template_id = $1', [req.params.id]);
      });
      res.redirect('/manage');
    } catch (err) {
      next(err);
    }
  });

  return router;
};
