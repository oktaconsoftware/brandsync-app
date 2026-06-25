export function setSession(userId) {
  localStorage.setItem("brandsync_user_id", String(userId));
}

export function getSession() {
  const id = localStorage.getItem("brandsync_user_id");
  return id ? Number(id) : null;
}

export function clearSession() {
  localStorage.removeItem("brandsync_user_id");
}
