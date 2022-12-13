export const ENDPOINTS = {
  properties: 'property/',
  myUser: 'users/me/',
  users: 'users/',
  putUser: (username: string) => `users/${username}/`,
  frameworkSolicitation: 'framework-solicitation/solicitation/',
  activityDivisionList: 'activity/division/',
  activityGroupList: 'activity/group/',
  activityList: 'activity/activity/',
  activityTypologyList: 'activity/division/',
  activityDocumentList: 'activity/document/',
  postDocument: 'framework-solicitation/document/',
};
