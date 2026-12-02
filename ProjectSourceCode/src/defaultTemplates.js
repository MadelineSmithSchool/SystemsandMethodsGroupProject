// Serialize default-template syncs with public template saves across server instances.
async function lockDefaultTemplates(transaction) {
  await transaction.any('SELECT pg_advisory_xact_lock(1380992852, 1)');
}

async function addDefaultTemplates(transaction, userId = null, templateId = null) {
  await lockDefaultTemplates(transaction);
  const templates = await transaction.any(
    `SELECT t.template_id
     FROM templates t
     JOIN users creator ON creator.user_id = t.user_id
     WHERE creator.username = $1 AND creator.deleted_at IS NULL AND t.privacy_level = 1
       AND ($2::int IS NULL OR t.template_id = $2)
     ORDER BY t.template_id
     FOR UPDATE OF t`,
    ['RPGTemplates', templateId]
  );
  if (!templates.length) return;

  await transaction.none(
    `INSERT INTO player_library (user_id, template_id)
     SELECT u.user_id, t.template_id
     FROM users u
     CROSS JOIN templates t
     WHERE u.deleted_at IS NULL
       AND ($2::int IS NULL OR u.user_id = $2)
       AND t.template_id = ANY($1::int[])
       AND NOT EXISTS (
         SELECT 1 FROM player_library library
         WHERE library.user_id = u.user_id AND library.template_id = t.template_id
       )`,
    [templates.map((template) => template.template_id), userId]
  );
}

module.exports = { addDefaultTemplates, lockDefaultTemplates };
//change