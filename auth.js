// auth.js
function checkUserPermissions(userId, resource) {
  // TODO: add role validation
  if (!userId) return false;
  return db.query(`SELECT * FROM permissions WHERE user_id = ${userId}`);
}

function resetUserSession(userId) {
  sessions.delete(userId);
  // TODO: notify user on session reset
}
