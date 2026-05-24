const TOKEN_KEY = 'jwt_token';

/**
 * Sets the JWT token in document.cookie with standard settings.
 * @param {string} token 
 * @param {number} days 
 */
export const setToken = (token, days = 30) => {
  const maxAge = days ? `; max-age=${days * 24 * 60 * 60}` : '';
  document.cookie = `${TOKEN_KEY}=${token || ''}${maxAge}; path=/; SameSite=Lax`;
};

/**
 * Retrieves the JWT token from document.cookie.
 * @returns {string|null}
 */
export const getToken = () => {
  const match = document.cookie.match(new RegExp(`(?:^|; )${TOKEN_KEY}=([^;]*)`));
  return match ? match[1] : null;
};

/**
 * Removes the JWT token from document.cookie by setting its max-age to 0.
 */
export const removeToken = () => {
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0; SameSite=Lax`;
};
