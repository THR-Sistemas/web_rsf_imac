export const ENDPOINTS = {
  properties: 'property/',
  owner: 'owner/',
  legalRepresentative: 'property/local/representative/',
  myUser: 'users/me/',
  users: 'users/',
  putUser: (username: string) => `users/${username}/`,
  frameworkSolicitation: 'framework-solicitation/solicitation/',
};
