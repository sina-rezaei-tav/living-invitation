type AuthVariables = {
  BETTER_AUTH_URL?: string;
  BETTER_AUTH_SECRET?: string;
};

export function readAuthSettings(variables: AuthVariables) {
  const secret = variables.BETTER_AUTH_SECRET?.trim();
  const url = URL.parse(variables.BETTER_AUTH_URL ?? '');

  if (!secret || secret.length < 32 || !url) return null;
  if (url.pathname !== '/' || url.search || url.hash || url.username || url.password) return null;

  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) return null;

  return { baseURL: url.origin, secret };
}
