export const guestUser = { name: 'Guest', email: '' };

export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

export function readArrayStorage(key, fallback = []) {
  const value = readStorage(key, fallback);
  return Array.isArray(value) ? value : fallback;
}

export function readUserStorage(key, fallback = guestUser) {
  const value = readStorage(key, fallback);

  if (value && typeof value === 'object' && typeof value.name === 'string') {
    return {
      name: value.name,
      email: typeof value.email === 'string' ? value.email : '',
    };
  }

  return fallback;
}

export function getRegisteredUsers() {
  const users = readArrayStorage('cinematch_users', []).filter(
    (user) =>
      user &&
      typeof user === 'object' &&
      typeof user.name === 'string' &&
      typeof user.email === 'string' &&
      typeof user.password === 'string',
  );
  const oldUser = readUserStorage('cinematch_user', null);
  const oldPassword = localStorage.getItem('cinematch_password');

  if (oldUser?.email && oldPassword && !users.some((user) => user.email === oldUser.email)) {
    return [...users, { ...oldUser, password: oldPassword }];
  }

  return users;
}

export function getInitialSessionUser() {
  if (localStorage.getItem('cinematch_logged_in') !== 'true') {
    return guestUser;
  }

  return readUserStorage('cinematch_session_user', readUserStorage('cinematch_user', guestUser));
}
